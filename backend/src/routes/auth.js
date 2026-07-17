import { Router } from "express";
import { hashPassword, verifyPassword, signToken, requireAuth } from "../services/auth.js";

export function authRouter(db) {
  const r = Router();

  r.post("/register", async (req, res) => {
    const { email, password, first_name, last_name } = req.body ?? {};
    if (!email || !password || password.length < 8)
      return res.status(400).json({ error: "email and 8+ char password required" });
    const existing = await db.findOne("users", { email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: "Email already registered" });
    const user = await db.insert("users", {
      email: email.toLowerCase(),
      first_name: (first_name ?? "").toString().trim() || null,
      last_name: (last_name ?? "").toString().trim() || null,
      password_hash: await hashPassword(password),
      role: "user",
      status: "active",
      created_at: new Date().toISOString(),
    });
    const token = signToken({ sub: user.id, role: user.role });
    res.json({
      token,
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, role: user.role },
    });
  });

  r.post("/login", async (req, res) => {
    const { email, password } = req.body ?? {};
    if (!email || !password) return res.status(400).json({ error: "email + password required" });
    const user = await db.findOne("users", { email: String(email).toLowerCase() });
    if (!user || !(await verifyPassword(password, user.password_hash)))
      return res.status(401).json({ error: "Invalid credentials" });
    await db.updateOne("users", { id: user.id }, { last_login_at: new Date().toISOString() });
    const token = signToken({ sub: user.id, role: user.role });
    res.json({
      token,
      user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, role: user.role },
    });
  });

  r.get("/me", requireAuth, async (req, res) => {
    const user = await db.findOne("users", { id: req.user.id });
    if (!user) return res.status(404).json({ error: "Not found" });
    let impersonator = null;
    if (req.user.impersonating) {
      const admin = await db.findOne("users", { id: req.user.impersonating });
      impersonator = admin
        ? { id: admin.id, email: admin.email, first_name: admin.first_name, last_name: admin.last_name }
        : null;
    }
    res.json({
      id: user.id,
      email: user.email,
      first_name: user.first_name ?? null,
      last_name: user.last_name ?? null,
      role: user.role,
      impersonating: impersonator,
    });
  });

  return r;
}
