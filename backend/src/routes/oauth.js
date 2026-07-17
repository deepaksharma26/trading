// OAuth 2.0 for Google, Facebook, and X (Twitter). All keys are configured
// from the admin panel and stored encrypted. Providers with missing config
// return 503 so the frontend can gracefully hide the buttons.

import { Router } from "express";
import { randomBytes, createHash } from "node:crypto";
import { getProviderConfig, getSettings } from "../services/settings.js";
import { hashPassword, signToken } from "../services/auth.js";

const PROVIDERS = {
  google: {
    authorize: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    userinfo: "https://openidconnect.googleapis.com/v1/userinfo",
    scope: "openid email profile",
    usePkce: false,
  },
  facebook: {
    authorize: "https://www.facebook.com/v18.0/dialog/oauth",
    token: "https://graph.facebook.com/v18.0/oauth/access_token",
    userinfo: "https://graph.facebook.com/me?fields=id,name,email",
    scope: "email public_profile",
    usePkce: false,
  },
  x: {
    authorize: "https://twitter.com/i/oauth2/authorize",
    token: "https://api.twitter.com/2/oauth2/token",
    userinfo: "https://api.twitter.com/2/users/me?user.fields=name,username",
    scope: "users.read tweet.read offline.access",
    usePkce: true,
  },
};

// In-memory PKCE / state store. Fine for a single-node deployment; swap for
// db-backed storage before you scale horizontally.
const flows = new Map();
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of flows) if (v.expires < now) flows.delete(k);
}, 60_000).unref?.();

function b64url(buf) {
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function featureEnabled(db, provider) {
  const s = await getSettings(db);
  return s.features[`${provider === "x" ? "x" : provider}_login_enabled`] === true;
}

async function findOrCreateUser(db, { email, provider, providerId, displayName }) {
  const lower = String(email).toLowerCase();
  let user = await db.findOne("users", { email: lower });
  if (user) return user;
  // Create with a random unusable password; user can only sign in via OAuth
  // (or reset password later via admin).
  const random = b64url(randomBytes(32));
  user = await db.insert("users", {
    email: lower,
    password_hash: await hashPassword(random),
    role: "user",
    status: "active",
    display_name: displayName ?? null,
    oauth_provider: provider,
    oauth_provider_id: providerId,
    created_at: new Date().toISOString(),
  });
  return user;
}

export function oauthRouter(db) {
  const r = Router();

  // Kick off flow — returns { url } for the frontend to redirect to.
  r.get("/:provider/start", async (req, res) => {
    const provider = req.params.provider;
    const meta = PROVIDERS[provider];
    if (!meta) return res.status(404).json({ error: "Unknown provider" });
    if (!(await featureEnabled(db, provider)))
      return res.status(503).json({ error: `${provider} login is disabled` });
    const cfg = await getProviderConfig(db, provider);
    if (!cfg) return res.status(503).json({ error: `${provider} is not configured` });

    const state = b64url(randomBytes(24));
    const flow = { provider, expires: Date.now() + 5 * 60_000 };
    const params = new URLSearchParams({
      client_id: cfg.client_id,
      redirect_uri: cfg.redirect_uri,
      response_type: "code",
      scope: meta.scope,
      state,
    });
    if (meta.usePkce) {
      const verifier = b64url(randomBytes(32));
      const challenge = b64url(createHash("sha256").update(verifier).digest());
      flow.verifier = verifier;
      params.set("code_challenge", challenge);
      params.set("code_challenge_method", "S256");
    }
    if (provider === "google") params.set("access_type", "online");
    flows.set(state, flow);

    res.json({ url: `${meta.authorize}?${params.toString()}` });
  });

  // Callback — exchange code, fetch userinfo, upsert user, redirect to
  // frontend with a signed JWT in the query string.
  r.get("/:provider/callback", async (req, res) => {
    const provider = req.params.provider;
    const meta = PROVIDERS[provider];
    if (!meta) return res.status(404).send("Unknown provider");
    const { code, state, error } = req.query;
    const flow = state ? flows.get(String(state)) : null;
    if (flow) flows.delete(String(state));

    const frontend = process.env.FRONTEND_URL || "/";
    const done = (params) => res.redirect(`${frontend}/oauth-callback?${new URLSearchParams(params).toString()}`);

    if (error) return done({ error: String(error) });
    if (!code || !flow || flow.provider !== provider) return done({ error: "invalid_state" });

    try {
      const cfg = await getProviderConfig(db, provider);
      if (!cfg) return done({ error: "not_configured" });

      // Exchange code for access_token
      const tokenBody = new URLSearchParams({
        grant_type: "authorization_code",
        code: String(code),
        redirect_uri: cfg.redirect_uri,
        client_id: cfg.client_id,
        client_secret: cfg.client_secret,
      });
      if (meta.usePkce && flow.verifier) tokenBody.set("code_verifier", flow.verifier);

      const tokenHeaders = { "Content-Type": "application/x-www-form-urlencoded" };
      // X requires HTTP Basic auth with client credentials for confidential clients
      if (provider === "x") {
        tokenHeaders.Authorization = "Basic " + Buffer.from(`${cfg.client_id}:${cfg.client_secret}`).toString("base64");
      }
      const tokenRes = await fetch(meta.token, { method: "POST", headers: tokenHeaders, body: tokenBody });
      const tokenJson = await tokenRes.json();
      if (!tokenRes.ok || !tokenJson.access_token) {
        return done({ error: "token_exchange_failed", detail: tokenJson.error_description || tokenJson.error || "unknown" });
      }

      // Fetch user info
      const infoRes = await fetch(meta.userinfo, {
        headers: { Authorization: `Bearer ${tokenJson.access_token}` },
      });
      const info = await infoRes.json();
      if (!infoRes.ok) return done({ error: "userinfo_failed" });

      let email = info.email;
      let displayName = info.name || info.given_name || info.username;
      let providerId = String(info.id ?? info.sub ?? info.data?.id ?? "");
      if (provider === "x") {
        // X doesn't return email in /users/me — fall back to a synthetic address.
        const u = info.data ?? {};
        providerId = String(u.id ?? "");
        displayName = u.name ?? u.username;
        email = u.username ? `${u.username}@x.oauth.local` : `${providerId}@x.oauth.local`;
      }
      if (!email) return done({ error: "no_email" });

      const user = await findOrCreateUser(db, { email, provider, providerId, displayName });
      await db.updateOne("users", { id: user.id }, { last_login_at: new Date().toISOString() });
      const token = signToken({ sub: user.id, role: user.role });
      return done({ token });
    } catch (e) {
      return done({ error: "server_error", detail: e.message });
    }
  });

  return r;
}
