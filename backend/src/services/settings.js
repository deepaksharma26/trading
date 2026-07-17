// App settings singleton: branding + OAuth provider config + feature toggles.
// OAuth client secrets are stored encrypted; the public GET endpoint never
// returns them.

import { encrypt, decrypt } from "./crypto.js";

const SETTINGS_ID = "global";

const DEFAULT_SETTINGS = {
  branding: {
    app_title: "Delta Terminal",
    app_description: "Production-grade real-time trading terminal for Delta Exchange.",
    logo_url: "",
    favicon_url: "/favicon.ico",
    primary_color: "#7c3aed",
    accent_color: "#22d3ee",
  },
  features: {
    registration_enabled: true,
    auto_approve_trades: false,
    google_login_enabled: false,
    facebook_login_enabled: false,
    x_login_enabled: false,
  },
  oauth: {
    google: { client_id: "", client_secret_enc: "", redirect_uri: "" },
    facebook: { client_id: "", client_secret_enc: "", redirect_uri: "" },
    x: { client_id: "", client_secret_enc: "", redirect_uri: "" },
  },
};

function mergeDefaults(saved) {
  const s = saved ?? {};
  return {
    branding: { ...DEFAULT_SETTINGS.branding, ...(s.branding ?? {}) },
    features: { ...DEFAULT_SETTINGS.features, ...(s.features ?? {}) },
    oauth: {
      google: { ...DEFAULT_SETTINGS.oauth.google, ...(s.oauth?.google ?? {}) },
      facebook: { ...DEFAULT_SETTINGS.oauth.facebook, ...(s.oauth?.facebook ?? {}) },
      x: { ...DEFAULT_SETTINGS.oauth.x, ...(s.oauth?.x ?? {}) },
    },
  };
}

export async function getSettings(db) {
  const row = await db.findOne("app_settings", { id: SETTINGS_ID });
  return mergeDefaults(row);
}

/** Public view — strip client secrets, keep client_id (needed for redirect URLs). */
export function toPublicSettings(s) {
  return {
    branding: s.branding,
    features: s.features,
    oauth: {
      google: { client_id: s.oauth.google.client_id, configured: Boolean(s.oauth.google.client_id) },
      facebook: { client_id: s.oauth.facebook.client_id, configured: Boolean(s.oauth.facebook.client_id) },
      x: { client_id: s.oauth.x.client_id, configured: Boolean(s.oauth.x.client_id) },
    },
  };
}

/** Admin view — expose whether each secret is configured, never the value. */
export function toAdminSettings(s) {
  return {
    branding: s.branding,
    features: s.features,
    oauth: {
      google: { client_id: s.oauth.google.client_id, redirect_uri: s.oauth.google.redirect_uri, has_secret: Boolean(s.oauth.google.client_secret_enc) },
      facebook: { client_id: s.oauth.facebook.client_id, redirect_uri: s.oauth.facebook.redirect_uri, has_secret: Boolean(s.oauth.facebook.client_secret_enc) },
      x: { client_id: s.oauth.x.client_id, redirect_uri: s.oauth.x.redirect_uri, has_secret: Boolean(s.oauth.x.client_secret_enc) },
    },
  };
}

/** Merge patch into the settings singleton, encrypting any new client secrets. */
export async function saveSettings(db, patch) {
  const current = await getSettings(db);
  const next = mergeDefaults(current);
  if (patch.branding) Object.assign(next.branding, patch.branding);
  if (patch.features) Object.assign(next.features, patch.features);
  if (patch.oauth) {
    for (const p of ["google", "facebook", "x"]) {
      const src = patch.oauth[p];
      if (!src) continue;
      if (typeof src.client_id === "string") next.oauth[p].client_id = src.client_id;
      if (typeof src.redirect_uri === "string") next.oauth[p].redirect_uri = src.redirect_uri;
      if (typeof src.client_secret === "string" && src.client_secret.length > 0) {
        next.oauth[p].client_secret_enc = encrypt(src.client_secret);
      }
    }
  }
  const existing = await db.findOne("app_settings", { id: SETTINGS_ID });
  if (existing) {
    await db.updateOne("app_settings", { id: SETTINGS_ID }, next);
  } else {
    await db.insert("app_settings", { id: SETTINGS_ID, ...next });
  }
  return next;
}

/** Get a decrypted OAuth provider config, or null if incomplete. */
export async function getProviderConfig(db, provider) {
  const s = await getSettings(db);
  const p = s.oauth[provider];
  if (!p || !p.client_id || !p.client_secret_enc || !p.redirect_uri) return null;
  return {
    client_id: p.client_id,
    client_secret: decrypt(p.client_secret_enc),
    redirect_uri: p.redirect_uri,
  };
}
