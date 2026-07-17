# Mobile app + API exposure plan

Two deliverables in this project: (1) publish a complete OpenAPI spec + docs page from the existing Node backend, (2) add a new `mobile/` Expo React Native app that consumes the same backend and mirrors every web feature with proper native navigation and biometric unlock.

## 1. Backend — expose all endpoints

Add to the existing Node backend (no breaking changes to web):

- `backend/src/openapi.js` — hand-authored OpenAPI 3.1 JSON covering every route currently in `backend/src/routes/*` and `backend/src/index.js`:
  - Auth: `/auth/register`, `/auth/login`, `/auth/me`, `/auth/refresh`, `/auth/logout`
  - Delta: `/delta/credentials`, `/delta/account`, `/delta/live-trading`, `/delta/reset`
  - Positions: `GET/POST /positions`, `POST /positions/manual`, `POST /positions/:id/close`, `POST /positions/:id/sl-tp`
  - Signals: `GET /signals`, `POST /signals/:id/approve|reject`, `GET /signals/history`, `GET /signals/algo-stats`
  - Settings: `GET /settings/public`, `GET/POST /settings/admin`
  - Admin: `GET /admin/users`, `POST /admin/users/:id/impersonate`, `GET /admin/audit`
  - OAuth: `GET /oauth/:provider/start`, `GET /oauth/:provider/callback`
  - Health/WS: `/health`, `/ws` (documented as WS upgrade)
  - Schemas for every request/response shape, JWT bearer security, error envelope.
- `GET /api/openapi.json` — serves the spec.
- `GET /api/docs` — Swagger UI (served from swagger-ui-dist via a static HTML page, no extra build step).
- `docs/API.md` — regenerated readable reference (auto from spec at author time; committed as static).
- Add short-lived access + refresh token endpoints (`/auth/refresh`) so mobile biometric unlock can renew silently. Web login flow is unchanged; the new refresh cookie is opt-in per client.

## 2. Mobile app — Expo React Native

New directory `mobile/` at repo root (separate `package.json`, isolated from web build).

Stack:
- Expo SDK (managed) + TypeScript
- React Navigation: **Drawer** (top-level: Dashboard, Screener, Signals, Chart, Reports, Activity, Settings, Admin, Sign out) wrapping a **Bottom Tabs** navigator for the 5 most-used screens (Dashboard, Screener, Signals, Chart, Reports). Secondary screens live in the drawer only.
- Stack navigator inside each tab for detail screens (Position detail, Signal detail, Symbol picker, Chart symbol search).
- `@tanstack/react-query` for data, same query keys as web where practical.
- `expo-secure-store` for JWT + refresh token.
- `expo-local-authentication` for FaceID / fingerprint unlock on app open (fallback to password).
- `react-native-gifted-charts` for PnL and price line charts (Lightweight Charts isn't RN-compatible).
- WebSocket via native `WebSocket` global, wrapping the same event shapes from `src/lib/backend-client.ts`.

Screens (feature parity with web):
- **Auth**: Login, Register, OAuth handoff (in-app browser via `expo-web-browser`), Biometric unlock gate.
- **Dashboard**: wallet badge, feed health, active trades list, quick close/modify sheet.
- **Screener**: trending coins, favorites, take-trade bottom sheet.
- **Signals**: pending approvals with confidence meters + approve/reject; History tab with filters + pagination.
- **Chart**: symbol search, timeframe, indicators (RSI/MACD/BB/EMA/ATR), draggable SL/TP via pan gestures, manual trade panel.
- **Reports**: KPIs, execution-mode filter, paper trade log, CSV share via `expo-sharing`.
- **Activity**: auto-exit log with filters + share.
- **Settings**: Delta credentials form, live/paper toggle, trade approval mode, auto-exit rules, alert rules, biometric toggle, sign out.
- **Admin** (role-gated): user list, impersonate, audit log.

Shared modules:
- `mobile/src/api/client.ts` — mirrors `backend-client.ts` (fetch + WS + heartbeat + backoff), reads `EXPO_PUBLIC_API_BASE_URL`.
- `mobile/src/api/generated-types.ts` — TS types generated from the OpenAPI spec (checked in) so RN and web share shapes.
- `mobile/src/auth/` — SecureStore-backed session + biometric gate + refresh flow.
- `mobile/src/theme/` — Emerald Prestige theme ported to RN StyleSheet + `expo-font` (Sora / Manrope).

Navigation shape:

```text
RootStack
├─ AuthStack (Login, Register, OAuthCallback)
└─ AppDrawer
   ├─ MainTabs (bottom)
   │  ├─ DashboardStack
   │  ├─ ScreenerStack
   │  ├─ SignalsStack
   │  ├─ ChartStack
   │  └─ ReportsStack
   ├─ ActivityStack
   ├─ SettingsStack
   └─ AdminStack (role-gated)
```

## 3. Docs + wiring

- `mobile/README.md` — setup, env vars (`EXPO_PUBLIC_API_BASE_URL`, `EXPO_PUBLIC_WS_URL`), `expo start`, EAS build hints.
- Root `README.md` — add "Mobile app" section pointing to `mobile/` and `/api/docs`.
- Top-level `.gitignore` addition for Expo artifacts.

## Out of scope for this pass

- App Store / Play Store submission and code signing (documented in `mobile/README.md`, not executed).
- Push notifications (mentioned as follow-up; alert rules stay in-app for v1).
- Rewriting the web app; web stays as-is.

## Technical notes

- No web routes, TanStack Start files, or existing backend routes are modified beyond additive OpenAPI/refresh-token endpoints.
- Mobile app is a separate workspace; it does not participate in the web Vite build.
- OpenAPI spec is the single source of truth for request/response shapes; both `src/lib/backend-client.ts` and `mobile/src/api/client.ts` will reference generated types in a follow-up cleanup.
