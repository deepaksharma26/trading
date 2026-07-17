import { MongoClient, ObjectId } from "mongodb";
import { DbAdapter } from "./adapter.js";

/** Native MongoDB adapter — flexible schema, ObjectId keys. */
export class MongoAdapter extends DbAdapter {
  constructor({ url, dbName }) {
    super();
    this.url = url;
    this.dbName = dbName;
    this.client = null;
    this.db = null;
  }

  async init() {
    this.client = new MongoClient(this.url);
    await this.client.connect();
    this.db = this.client.db(this.dbName);
    // Indexes matching schema spec
    await Promise.all([
      this.db.collection("users").createIndex({ email: 1 }, { unique: true }),
      this.db.collection("user_profiles").createIndex({ user_id: 1 }),
      this.db.collection("active_trades").createIndex({ user_id: 1, coin_symbol: 1 }),
      this.db.collection("trade_signals").createIndex({ user_id: 1, status: 1 }),
      this.db.collection("trade_analytics").createIndex({ user_id: 1, execution_date: -1 }),
    ]);
    console.log(`[db] mongo connected: ${this.dbName}`);
  }

  async close() { await this.client?.close(); }

  #toId(q) {
    if (!q) return q;
    const out = { ...q };
    if (out.id) { out._id = typeof out.id === "string" ? new ObjectId(out.id) : out.id; delete out.id; }
    return out;
  }
  #fromDoc(d) { if (!d) return d; const { _id, ...rest } = d; return { id: _id.toString(), ...rest }; }

  async insert(collection, doc) {
    const r = await this.db.collection(collection).insertOne({ ...doc });
    return { id: r.insertedId.toString(), ...doc };
  }
  async findOne(collection, query) {
    const r = await this.db.collection(collection).findOne(this.#toId(query));
    return this.#fromDoc(r);
  }
  async find(collection, query = {}, { limit, sort } = {}) {
    let cur = this.db.collection(collection).find(this.#toId(query));
    if (sort) cur = cur.sort(sort);
    if (limit) cur = cur.limit(limit);
    return (await cur.toArray()).map((d) => this.#fromDoc(d));
  }
  async updateOne(collection, query, patch) {
    await this.db.collection(collection).updateOne(this.#toId(query), { $set: patch });
    return this.findOne(collection, query);
  }
  async deleteOne(collection, query) {
    await this.db.collection(collection).deleteOne(this.#toId(query));
  }
}
