// RBAC + audit helpers.
// Rule: an admin acting through an impersonation token (req.user.impersonating set)
// gets READ-ONLY access. All state-changing routes must be gated with
// `denyDuringImpersonation` so admins can look but never act on the user's behalf.

export function isImpersonating(req) {
  return Boolean(req.user?.impersonating);
}

/** Deny any mutation while an admin is impersonating a user. */
export function denyDuringImpersonation(req, res, next) {
  if (isImpersonating(req)) {
    return res.status(403).json({
      error: "Read-only: impersonation sessions cannot perform this action",
      code: "IMPERSONATION_READONLY",
    });
  }
  next();
}

/**
 * Append an audit-log entry. Never throws — audit failures must not block
 * business logic, but they are logged to stderr for observability.
 */
export async function audit(db, req, action, meta = {}) {
  try {
    const actor = req.user?.impersonating ?? req.user?.id ?? null;
    await db.insert("audit_log", {
      actor_user_id: actor,
      subject_user_id: req.user?.id ?? null,
      impersonating: Boolean(req.user?.impersonating),
      action,
      meta: { ...meta, ip: req.ip, ua: req.headers?.["user-agent"] ?? null },
      ts: new Date().toISOString(),
    });
  } catch (e) {
    console.error("[audit] failed to record", action, e?.message);
  }
}
