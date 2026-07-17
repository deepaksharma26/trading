// OpenAPI 3.1 spec + Swagger UI docs page for the Delta Terminal backend.
// Mounted at /api/openapi.json and /api/docs.

export const openapiSpec = {
  openapi: "3.1.0",
  info: {
    title: "Delta Terminal API",
    version: "1.0.0",
    description:
      "REST + WebSocket API powering the Delta Terminal web app and the Expo mobile app. " +
      "All authenticated endpoints require `Authorization: Bearer <jwt>` (RS256).",
  },
  servers: [
    { url: "/api", description: "Same-origin" },
    { url: "http://localhost:4000/api", description: "Local dev" },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    schemas: {
      Error: {
        type: "object",
        properties: { error: { type: "string" } },
        required: ["error"],
      },
      User: {
        type: "object",
        properties: {
          id: { type: "string" },
          email: { type: "string", format: "email" },
          first_name: { type: "string", nullable: true },
          last_name: { type: "string", nullable: true },
          role: { type: "string", enum: ["user", "admin"] },
          impersonating: { type: "object", nullable: true },
        },
      },
      AuthResponse: {
        type: "object",
        properties: {
          token: { type: "string" },
          refresh_token: { type: "string" },
          user: { $ref: "#/components/schemas/User" },
        },
      },
      RegisterRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string", minLength: 8 },
          first_name: { type: "string" },
          last_name: { type: "string" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: { type: "string", format: "email" },
          password: { type: "string" },
        },
      },
      DeltaCredentials: {
        type: "object",
        required: ["api_key", "api_secret"],
        properties: {
          api_key: { type: "string" },
          api_secret: { type: "string" },
          region: { type: "string", enum: ["india", "global"] },
          account_label: { type: "string" },
        },
      },
      DeltaAccount: {
        type: "object",
        properties: {
          connected: { type: "boolean" },
          account_id: { type: "string" },
          email: { type: "string" },
          balance: { type: "number" },
          currency: { type: "string" },
          permissions: { type: "array", items: { type: "string" } },
          last_synced_at: { type: "string", format: "date-time" },
        },
      },
      Position: {
        type: "object",
        properties: {
          _id: { type: "string" },
          coin_symbol: { type: "string" },
          position_side: { type: "string", enum: ["LONG", "SHORT"] },
          entry_price: { type: "number" },
          current_price: { type: "number" },
          size: { type: "number" },
          leverage: { type: "number" },
          stop_loss: { type: "number" },
          take_profit: { type: "number" },
          pnl: { type: "number" },
          pnl_pct: { type: "number" },
          order_status: {
            type: "string",
            enum: ["PENDING_APPROVAL", "SUBMITTED", "PARTIALLY_FILLED", "FILLED", "CANCELED", "REJECTED"],
          },
          execution_mode: { type: "string", enum: ["paper", "live"] },
          opened_at: { type: "string", format: "date-time" },
        },
      },
      ManualTradeRequest: {
        type: "object",
        required: ["coin_symbol", "position_side", "entry_price", "stop_loss", "take_profit", "order_size_value"],
        properties: {
          coin_symbol: { type: "string" },
          position_side: { type: "string", enum: ["LONG", "SHORT"] },
          entry_price: { type: "number" },
          stop_loss: { type: "number" },
          take_profit: { type: "number" },
          order_size_value: { type: "number" },
          leverage: { type: "number" },
          order_sizing_type: { type: "string", enum: ["FIXED_AMOUNT", "PERCENTAGE"] },
        },
      },
      SlTpRequest: {
        type: "object",
        required: ["stop_loss", "take_profit"],
        properties: {
          stop_loss: { type: "number" },
          take_profit: { type: "number" },
        },
      },
      Signal: {
        type: "object",
        properties: {
          _id: { type: "string" },
          coin_symbol: { type: "string" },
          position_side: { type: "string", enum: ["LONG", "SHORT"] },
          entry_price: { type: "number" },
          stop_loss: { type: "number" },
          take_profit: { type: "number" },
          leverage: { type: "number" },
          confidence: { type: "number", minimum: 0, maximum: 1 },
          rationale: { type: "string" },
          algo: { type: "string" },
          algo_name: { type: "string" },
          timeframe: { type: "string" },
          created_at: { type: "string", format: "date-time" },
          expires_at: { type: "string", format: "date-time" },
        },
      },
      SignalHistoryResponse: {
        type: "object",
        properties: {
          items: { type: "array", items: { $ref: "#/components/schemas/Signal" } },
          total: { type: "integer" },
          page: { type: "integer" },
          pageSize: { type: "integer" },
          stats: { type: "object", additionalProperties: true },
        },
      },
      AdminSettings: {
        type: "object",
        properties: {
          branding: { type: "object", additionalProperties: true },
          features: { type: "object", additionalProperties: true },
          oauth: { type: "object", additionalProperties: true },
        },
      },
      PublicSettings: { type: "object", additionalProperties: true },
      AuditEntry: {
        type: "object",
        properties: {
          id: { type: "string" },
          actor_user_id: { type: "string", nullable: true },
          subject_user_id: { type: "string", nullable: true },
          action: { type: "string" },
          impersonating: { type: "boolean" },
          meta: { type: "object", additionalProperties: true },
          ts: { type: "string", format: "date-time" },
        },
      },
      LiveTradingState: {
        type: "object",
        properties: {
          ok: { type: "boolean" },
          live_trading_enabled: { type: "boolean" },
          has_credentials: { type: "boolean" },
          env_enabled: { type: "boolean" },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    "/health": {
      get: {
        tags: ["System"],
        summary: "Service health probe",
        security: [],
        responses: { 200: { description: "OK", content: { "application/json": { schema: { type: "object" } } } } },
      },
    },
    "/openapi.json": {
      get: { tags: ["System"], summary: "Full OpenAPI spec", security: [], responses: { 200: { description: "Spec" } } },
    },
    "/docs": {
      get: { tags: ["System"], summary: "Swagger UI", security: [], responses: { 200: { description: "HTML" } } },
    },

    "/auth/register": {
      post: {
        tags: ["Auth"], security: [], summary: "Create a new user account",
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/RegisterRequest" } } } },
        responses: { 200: json("AuthResponse"), 400: err(), 409: err() },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"], security: [], summary: "Exchange email+password for a JWT",
        requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/LoginRequest" } } } },
        responses: { 200: json("AuthResponse"), 401: err() },
      },
    },
    "/auth/refresh": {
      post: {
        tags: ["Auth"], security: [], summary: "Exchange a refresh token for a new access token (mobile)",
        requestBody: { content: { "application/json": { schema: { type: "object", properties: { refresh_token: { type: "string" } }, required: ["refresh_token"] } } } },
        responses: { 200: json("AuthResponse"), 401: err() },
      },
    },
    "/auth/me": {
      get: { tags: ["Auth"], summary: "Current user profile", responses: { 200: json("User"), 401: err() } },
    },

    "/auth/oauth/{provider}/start": {
      get: {
        tags: ["Auth"], security: [], summary: "Begin OAuth flow (google|facebook|x)",
        parameters: [{ name: "provider", in: "path", required: true, schema: { type: "string" } }],
        responses: { 302: { description: "Redirect to provider" } },
      },
    },
    "/auth/oauth/{provider}/callback": {
      get: {
        tags: ["Auth"], security: [], summary: "OAuth provider callback",
        parameters: [{ name: "provider", in: "path", required: true, schema: { type: "string" } }],
        responses: { 302: { description: "Redirect back to app with token" } },
      },
    },

    "/settings/public": {
      get: { tags: ["Settings"], security: [], summary: "Public branding + feature toggles", responses: { 200: json("PublicSettings") } },
    },
    "/settings/admin": {
      get: { tags: ["Settings"], summary: "Full admin settings (admin only)", responses: { 200: json("AdminSettings"), 403: err() } },
      post: {
        tags: ["Settings"], summary: "Update admin settings",
        requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/AdminSettings" } } } },
        responses: { 200: json("AdminSettings"), 403: err() },
      },
    },

    "/delta/credentials": {
      post: {
        tags: ["Delta"], summary: "Save Delta Exchange API credentials for the current user",
        requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/DeltaCredentials" } } } },
        responses: { 200: json("DeltaAccount"), 400: err(), 401: err() },
      },
    },
    "/delta/account": {
      get: { tags: ["Delta"], summary: "Get live Delta account snapshot", responses: { 200: json("DeltaAccount"), 401: err() } },
    },
    "/delta/live-trading": {
      get: { tags: ["Delta"], summary: "Get live/paper mode", responses: { 200: json("LiveTradingState") } },
      post: {
        tags: ["Delta"], summary: "Toggle live/paper mode",
        requestBody: { content: { "application/json": { schema: { type: "object", properties: { enabled: { type: "boolean" } }, required: ["enabled"] } } } },
        responses: { 200: json("LiveTradingState") },
      },
    },

    "/positions": {
      get: { tags: ["Positions"], summary: "List open positions", responses: { 200: { description: "Array", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Position" } } } } } } },
    },
    "/positions/manual": {
      post: {
        tags: ["Positions"], summary: "Place a manual trade",
        requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/ManualTradeRequest" } } } },
        responses: { 200: json("Position"), 400: err() },
      },
    },
    "/positions/{id}/close": {
      post: {
        tags: ["Positions"], summary: "Market-close a position",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: err() },
      },
    },
    "/positions/{id}/sl-tp": {
      post: {
        tags: ["Positions"], summary: "Modify stop-loss / take-profit",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: { content: { "application/json": { schema: { $ref: "#/components/schemas/SlTpRequest" } } } },
        responses: { 200: json("Position"), 400: err() },
      },
    },

    "/signals": {
      get: {
        tags: ["Signals"], summary: "List signals (default: pending)",
        parameters: [{ name: "status", in: "query", schema: { type: "string", enum: ["pending", "approved", "rejected", "expired"] } }],
        responses: { 200: { description: "Array", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Signal" } } } } } },
      },
    },
    "/signals/{id}/approve": {
      post: {
        tags: ["Signals"], summary: "Approve a pending signal → opens a position",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "OK" }, 404: err() },
      },
    },
    "/signals/{id}/reject": {
      post: {
        tags: ["Signals"], summary: "Reject a pending signal",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        requestBody: { content: { "application/json": { schema: { type: "object", properties: { reason: { type: "string" } } } } } },
        responses: { 200: { description: "OK" } },
      },
    },
    "/signals/history": {
      get: {
        tags: ["Signals"], summary: "Signal history with filters + pagination",
        parameters: [
          q("q"), q("side"), q("outcome"), q("algo"), q("from"), q("to"),
          q("minConfidence", "integer"), q("sort"), q("dir"),
          q("page", "integer"), q("limit", "integer"),
        ],
        responses: { 200: json("SignalHistoryResponse") },
      },
    },
    "/signals/algo-stats": {
      get: { tags: ["Signals"], summary: "Per-algo comparison stats", responses: { 200: { description: "Object" } } },
    },

    "/admin/users": {
      get: { tags: ["Admin"], summary: "List all users", responses: { 200: { description: "Array" }, 403: err() } },
    },
    "/admin/users/{id}/impersonate": {
      post: {
        tags: ["Admin"], summary: "Mint an impersonation JWT for a user (read-only)",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: json("AuthResponse"), 403: err() },
      },
    },
    "/admin/audit": {
      get: {
        tags: ["Admin"], summary: "Audit log with filters",
        parameters: [q("actor"), q("subject"), q("action"), q("limit", "integer")],
        responses: { 200: { description: "Array", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/AuditEntry" } } } } } },
      },
    },

    "/ws": {
      get: {
        tags: ["Realtime"],
        summary: "WebSocket upgrade (?token=<jwt>). Streams position/order/signal/account events.",
        security: [],
        responses: { 101: { description: "Switching protocols" } },
      },
    },
  },
};

function json(ref) {
  return {
    description: "OK",
    content: { "application/json": { schema: { $ref: `#/components/schemas/${ref}` } } },
  };
}
function err() {
  return {
    description: "Error",
    content: { "application/json": { schema: { $ref: "#/components/schemas/Error" } } },
  };
}
function q(name, type = "string") {
  return { name, in: "query", schema: { type } };
}

// Standalone Swagger UI HTML — no build step required, loads from CDN.
export const swaggerHtml = /* html */ `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Delta Terminal API — Docs</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
    <style>body{margin:0;background:#0b1120}</style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: "./openapi.json",
        dom_id: "#swagger-ui",
        deepLinking: true,
        docExpansion: "list",
        persistAuthorization: true,
      });
    </script>
  </body>
</html>`;

export function mountOpenApi(app) {
  app.get("/api/openapi.json", (_req, res) => res.json(openapiSpec));
  app.get("/api/docs", (_req, res) => res.type("html").send(swaggerHtml));
}
