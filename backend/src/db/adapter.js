/**
 * Database adapter contract. Both MongoAdapter and MySqlAdapter implement
 * the same async surface so the rest of the app never branches on driver.
 *
 * Documents/rows are plain JS objects with these shapes:
 *  users:            { id, email, password_hash, status, created_at }
 *  user_profiles:    { id, user_id, delta_api_key_enc, delta_api_secret_enc,
 *                      delta_region, max_risk_per_trade_pct, default_leverage,
 *                      updated_at }
 *  active_trades:    { id, user_id, coin_symbol, position_side,
 *                      order_sizing_type, order_size_value, leverage,
 *                      entry_price, current_status, stop_loss, take_profit,
 *                      max_wait_time_minutes, order_status, fill_price,
 *                      filled_size, order_id, timestamp }
 *  trade_signals:    { id, user_id, coin_symbol, position_side, entry_price,
 *                      stop_loss, take_profit, order_sizing_type,
 *                      order_size_value, leverage, confidence, rationale,
 *                      indicators, status, created_at, expires_at }
 *  trade_analytics:  { id, user_id, trade_id, realized_pnl, is_profitable,
 *                      risk_percentage_used, account_balance_snapshot,
 *                      execution_date }
 */

export class DbAdapter {
  async init() { throw new Error("not implemented"); }
  async close() { throw new Error("not implemented"); }

  // Generic CRUD keyed by collection/table name.
  async insert(collection, doc) { throw new Error("not implemented"); }
  async findOne(collection, query) { throw new Error("not implemented"); }
  async find(collection, query = {}, opts = {}) { throw new Error("not implemented"); }
  async updateOne(collection, query, patch) { throw new Error("not implemented"); }
  async deleteOne(collection, query) { throw new Error("not implemented"); }
}
