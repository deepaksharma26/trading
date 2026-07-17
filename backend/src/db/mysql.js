import mysql from "mysql2/promise";
import { randomUUID } from "node:crypto";
import { DbAdapter } from "./adapter.js";

/**
 * MySQL adapter. Uses a `data JSON` column so we keep the same
 * document-shaped API as the Mongo adapter — no schema migrations when
 * fields evolve. Primary keys are CHAR(36) UUIDs.
 */
const TABLES = ["users", "user_profiles", "active_trades", "trade_signals", "trade_analytics", "app_settings", "audit_log"];

export class MySqlAdapter extends DbAdapter {
  constructor(cfg) { super(); this.cfg = cfg; this.pool = null; }

  async init() {
    this.pool = mysql.createPool({
      host: this.cfg.host,
      port: this.cfg.port,
      user: this.cfg.user,
      password: this.cfg.password,
      database: this.cfg.database,
      waitForConnections: true,
      connectionLimit: 10,
    });
    for (const t of TABLES) {
      await this.pool.query(
        `CREATE TABLE IF NOT EXISTS \`${t}\` (
          id CHAR(36) NOT NULL PRIMARY KEY,
          data JSON NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
      );
    }
    // Backfill schema on legacy tables that predate the current shape.
    for (const t of TABLES) {
      try { await this.pool.query(`ALTER TABLE \`${t}\` MODIFY COLUMN \`id\` CHAR(36) NOT NULL`); } catch { /* ok */ }
      try { await this.pool.query(`ALTER TABLE \`${t}\` ADD COLUMN \`data\` JSON NOT NULL`); } catch { /* ok */ }
    }
    // Helpful generated column indexes (best-effort; ignore if already there)
    const idx = [
      ["users", "email", "VARCHAR(255)"],
      ["user_profiles", "user_id", "CHAR(36)"],
      ["active_trades", "user_id", "CHAR(36)"],
      ["trade_signals", "user_id", "CHAR(36)"],
      ["trade_analytics", "user_id", "CHAR(36)"],
    ];
    for (const [t, field, type] of idx) {
      try {
        await this.pool.query(
          `ALTER TABLE \`${t}\`
            ADD COLUMN \`${field}_idx\` ${type}
              GENERATED ALWAYS AS (JSON_UNQUOTE(JSON_EXTRACT(data, '$.${field}'))) STORED,
            ADD INDEX \`idx_${t}_${field}\` (\`${field}_idx\`);`,
        );
      } catch { /* already exists */ }
    }
    console.log(`[db] mysql connected: ${this.cfg.database}`);
  }

  async close() { await this.pool?.end(); }

  #where(query) {
    const clauses = []; const params = [];
    for (const [k, v] of Object.entries(query || {})) {
      if (k === "id") { clauses.push("id = ?"); params.push(v); }
      else { clauses.push("JSON_UNQUOTE(JSON_EXTRACT(data, ?)) = ?"); params.push(`$.${k}`, String(v)); }
    }
    return { sql: clauses.length ? `WHERE ${clauses.join(" AND ")}` : "", params };
  }

  async insert(collection, doc) {
    const id = doc.id ?? randomUUID();
    const full = { id, ...doc };
    await this.pool.query(`INSERT INTO \`${collection}\` (id, data) VALUES (?, ?)`, [id, JSON.stringify(full)]);
    return full;
  }
  #parseRow(v) {
    // mysql2 auto-parses JSON columns to objects; older/other configs return a string.
    if (v == null) return null;
    if (typeof v === "string") { try { return JSON.parse(v); } catch { return null; } }
    return v;
  }
  async findOne(collection, query) {
    const { sql, params } = this.#where(query);
    const [rows] = await this.pool.query(`SELECT data FROM \`${collection}\` ${sql} LIMIT 1`, params);
    return rows[0] ? this.#parseRow(rows[0].data) : null;
  }
  async find(collection, query = {}, { limit, sort } = {}) {
    const { sql, params } = this.#where(query);
    let order = "";
    if (sort) {
      const [k, dir] = Object.entries(sort)[0];
      order = `ORDER BY JSON_UNQUOTE(JSON_EXTRACT(data, '$.${k}')) ${dir === -1 ? "DESC" : "ASC"}`;
    }
    const lim = limit ? `LIMIT ${Number(limit)}` : "";
    const [rows] = await this.pool.query(`SELECT data FROM \`${collection}\` ${sql} ${order} ${lim}`, params);
    return rows.map((r) => this.#parseRow(r.data));
  }
  async updateOne(collection, query, patch) {
    const existing = await this.findOne(collection, query);
    if (!existing) return null;
    const merged = { ...existing, ...patch };
    await this.pool.query(`UPDATE \`${collection}\` SET data = ? WHERE id = ?`, [JSON.stringify(merged), existing.id]);
    return merged;
  }
  async deleteOne(collection, query) {
    const { sql, params } = this.#where(query);
    await this.pool.query(`DELETE FROM \`${collection}\` ${sql} LIMIT 1`, params);
  }
}
