import crypto from "node:crypto";

/**
 * Minimal signed Delta Exchange REST client. Works for both regions:
 *   india  -> https://api.india.delta.exchange
 *   global -> https://api.delta.exchange
 */
export class DeltaClient {
  constructor({ apiKey, apiSecret, region = "india" }) {
    this.apiKey = apiKey;
    this.apiSecret = apiSecret;
    this.baseUrl =
      region === "global" ? "https://api.delta.exchange" : "https://api.india.delta.exchange";
  }

  #sign({ method, path, query = "", body = "" }) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const payload = method + timestamp + path + query + body;
    const signature = crypto.createHmac("sha256", this.apiSecret).update(payload).digest("hex");
    return { timestamp, signature };
  }

  async #request(method, path, { query = "", body } = {}) {
    const bodyStr = body ? JSON.stringify(body) : "";
    const { timestamp, signature } = this.#sign({ method, path, query, body: bodyStr });
    const res = await fetch(`${this.baseUrl}${path}${query}`, {
      method,
      headers: {
        "api-key": this.apiKey,
        signature,
        timestamp,
        "Content-Type": "application/json",
        "User-Agent": "delta-terminal/1.0",
      },
      body: bodyStr || undefined,
    });
    const text = await res.text();
    let json = null; try { json = JSON.parse(text); } catch { /* text response */ }
    if (!res.ok) {
      const msg = json?.error?.code || json?.error || text || res.statusText;
      throw new Error(`Delta ${res.status}: ${typeof msg === "string" ? msg : JSON.stringify(msg)}`);
    }
    return json;
  }

  profile()  { return this.#request("GET", "/v2/profile"); }
  balances() { return this.#request("GET", "/v2/wallet/balances"); }
  positions(){ return this.#request("GET", "/v2/positions/margined"); }
  cancelAllOrders(product_id) {
    return this.#request("DELETE", "/v2/orders/all", { body: { product_id } });
  }

  // ---------------- Order routing ----------------
  // Public products list — maps symbol -> product_id / contract_value / lot size.
  async products() {
    const res = await fetch(`${this.baseUrl}/v2/products`, {
      headers: { "User-Agent": "delta-terminal/1.0" },
    });
    if (!res.ok) throw new Error(`Delta products ${res.status}`);
    return res.json();
  }

  // Place an order. `body` matches Delta's schema.
  placeOrder(body) {
    return this.#request("POST", "/v2/orders", { body });
  }
  getOrder(id) {
    return this.#request("GET", `/v2/orders/${id}`);
  }
  cancelOrder(id, product_id) {
    return this.#request("DELETE", "/v2/orders", { body: { id, product_id } });
  }
}
