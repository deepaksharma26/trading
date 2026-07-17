import { Router } from "express";
import { requireAuth, requireAdmin, signToken } from "../services/auth.js";
import { audit } from "../services/rbac.js";

export function adminRouter(db) {
  const r = Router();
  r.use(requireAuth, requireAdmin);

  r.get("/users", async (_req, res) => {
    const users = await db.find("users", {}, { sort: { created_at: -1 } });
    const profiles = await db.find("user_profiles", {});
    const byUser = new Map(profiles.map((p) => [p.user_id, p]));
    res.json(
      users.map((u) => ({
        id: u.id,
        email: u.email,
        role: u.role,
        status: u.status,
        created_at: u.created_at,
        last_login_at: u.last_login_at ?? null,
        delta_linked: Boolean(byUser.get(u.id)?.delta_api_key_enc),
      })),
    );
  });

  r.post("/impersonate/:userId", async (req, res) => {
    const target = await db.findOne("users", { id: req.params.userId });
    if (!target) return res.status(404).json({ error: "User not found" });
    if (target.role === "admin") return res.status(403).json({ error: "Cannot impersonate another admin" });
    const token = signToken(
      { sub: target.id, role: "user", impersonating: req.user.id },
      { impersonating: true },
    );
    await audit(db, req, "impersonate.start", { target_user_id: target.id, target_email: target.email });
    res.json({ token, user: { id: target.id, email: target.email, role: target.role } });
  });

  // Recent audit trail — supports filtering by actor / subject / action.
  r.get("/audit", async (req, res) => {
    const q = {};
    if (req.query.actor) q.actor_user_id = req.query.actor;
    if (req.query.subject) q.subject_user_id = req.query.subject;
    if (req.query.action) q.action = req.query.action;
    const rows = await db.find("audit_log", q, { sort: { ts: -1 }, limit: Number(req.query.limit ?? 200) });
    // decorate with emails so the UI doesn't need a second round-trip
    const ids = new Set();
    for (const r of rows) { if (r.actor_user_id) ids.add(r.actor_user_id); if (r.subject_user_id) ids.add(r.subject_user_id); }
    const users = await db.find("users", {});
    const emailById = new Map(users.map((u) => [u.id, u.email]));
    res.json(rows.map((r) => ({
      ...r,
      actor_email: r.actor_user_id ? emailById.get(r.actor_user_id) ?? null : null,
      subject_email: r.subject_user_id ? emailById.get(r.subject_user_id) ?? null : null,
    })));
  });

  return r;
}
