// RS256 (asymmetric) JWT signing + bcrypt password hashing.
// The RSA keypair is generated on first boot and persisted to the DB in
// the `app_settings` singleton, so tokens survive restarts.

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateKeyPairSync } from "node:crypto";
import { encrypt, decrypt } from "./crypto.js";

const TTL = "24h";
const IMPERSONATE_TTL = "30m";

let PRIVATE_KEY = null;
let PUBLIC_KEY = null;

/** Load JWT keys from env or db; generate + persist on first boot. */
export async function initAuthKeys(db) {
  const envPriv = process.env.JWT_PRIVATE_KEY;
  const envPub = process.env.JWT_PUBLIC_KEY;
  if (envPriv && envPub) {
    PRIVATE_KEY = envPriv.replace(/\\n/g, "\n");
    PUBLIC_KEY = envPub.replace(/\\n/g, "\n");
    console.log("[auth] using RS256 keys from env");
    return;
  }
  const existing = await db.findOne("app_settings", { id: "jwt_keys" });
  if (existing?.private_enc && existing?.public_pem) {
    try {
      PRIVATE_KEY = decrypt(existing.private_enc);
      PUBLIC_KEY = existing.public_pem;
      console.log("[auth] loaded RS256 keys from db");
      return;
    } catch (err) {
      console.warn(
        "[auth] failed to decrypt stored JWT keys (ENCRYPTION_KEY changed?). Regenerating keypair; existing sessions will be invalidated.",
        err?.message ?? err,
      );
      if (typeof db.deleteOne === "function") {
        await db.deleteOne("app_settings", { id: "jwt_keys" });
      } else if (typeof db.updateOne === "function") {
        await db.updateOne("app_settings", { id: "jwt_keys" }, { private_enc: null, public_pem: null });
      }
    }
  }
  const { privateKey, publicKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
  });
  PRIVATE_KEY = privateKey;
  PUBLIC_KEY = publicKey;
  const payload = {
    id: "jwt_keys",
    private_enc: encrypt(privateKey),
    public_pem: publicKey,
    created_at: new Date().toISOString(),
  };
  const existingRow = await db.findOne("app_settings", { id: "jwt_keys" });
  if (existingRow) {
    await db.updateOne("app_settings", { id: "jwt_keys" }, payload);
  } else {
    await db.insert("app_settings", payload);
  }
  console.log("[auth] generated new RS256 keypair");
}

export async function hashPassword(pw) {
  return bcrypt.hash(pw, 12);
}
export async function verifyPassword(pw, hash) {
  return bcrypt.compare(pw, hash);
}
export function signToken(payload, opts = {}) {
  if (!PRIVATE_KEY) throw new Error("Auth keys not initialised");
  return jwt.sign(payload, PRIVATE_KEY, {
    algorithm: "RS256",
    expiresIn: opts.impersonating ? IMPERSONATE_TTL : TTL,
  });
}
export function verifyToken(token) {
  if (!PUBLIC_KEY) return null;
  try {
    return jwt.verify(token, PUBLIC_KEY, { algorithms: ["RS256"] });
  } catch {
    return null;
  }
}

export function requireAuth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  const payload = token ? verifyToken(token) : null;
  if (!payload) return res.status(401).json({ error: "Unauthorized" });
  req.user = { id: payload.sub, role: payload.role, impersonating: payload.impersonating };
  next();
}

export function requireAdmin(req, res, next) {
  const isAdmin = req.user?.role === "admin" && !req.user?.impersonating;
  if (!isAdmin) return res.status(403).json({ error: "Forbidden" });
  next();
}

/** True super-admin only (email lock) — used for destructive settings ops. */
export function requireSuperAdmin(db) {
  return async (req, res, next) => {
    if (req.user?.impersonating) return res.status(403).json({ error: "Forbidden" });
    const user = await db.findOne("users", { id: req.user.id });
    if (user?.role !== "admin" || !user?.is_super_admin) {
      return res.status(403).json({ error: "Super admin only" });
    }
    next();
  };
}
