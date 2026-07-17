// Public + admin settings endpoints. Branding, feature toggles, and OAuth
// keys are all edited from the admin panel and read publicly (secrets
// stripped) by the frontend on load.

import { Router } from "express";
import { requireAuth, requireAdmin } from "../services/auth.js";
import { getSettings, saveSettings, toAdminSettings, toPublicSettings } from "../services/settings.js";
import { audit } from "../services/rbac.js";

export function settingsRouter(db) {
  const r = Router();

  // Public — no auth. Used by the frontend to render branding and social
  // buttons before login.
  r.get("/public", async (_req, res) => {
    const s = await getSettings(db);
    res.json(toPublicSettings(s));
  });

  // Admin — read (with per-provider "has_secret" flags but never the value).
  r.get("/admin", requireAuth, requireAdmin, async (_req, res) => {
    const s = await getSettings(db);
    res.json(toAdminSettings(s));
  });

  // Admin — patch. Impersonation-guarded (requireAdmin already enforces it).
  r.post("/admin", requireAuth, requireAdmin, async (req, res) => {
    const next = await saveSettings(db, req.body ?? {});
    await audit(db, req, "settings.update", {
      keys: Object.keys(req.body ?? {}),
    });
    res.json(toAdminSettings(next));
  });

  return r;
}
