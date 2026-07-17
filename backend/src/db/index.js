import { MongoAdapter } from "./mongo.js";
import { MySqlAdapter } from "./mysql.js";

/**
 * Factory that returns a DbAdapter based on env DB_DRIVER.
 * Set DB_DRIVER=mongo (default) or DB_DRIVER=mysql.
 */
export function createDb() {
  const driver = (process.env.DB_DRIVER ?? "mongo").toLowerCase();
  if (driver === "mysql") {
    return new MySqlAdapter({
      host: process.env.MYSQL_HOST ?? "localhost",
      port: Number(process.env.MYSQL_PORT ?? 3306),
      user: process.env.MYSQL_USER ?? "root",
      password: process.env.MYSQL_PASSWORD ?? "",
      database: process.env.MYSQL_DATABASE ?? "delta_terminal",
    });
  }
  if (driver === "mongo" || driver === "mongodb") {
    return new MongoAdapter({
      url: process.env.MONGO_URL ?? "mongodb://localhost:27017",
      dbName: process.env.MONGO_DB ?? "delta_terminal",
    });
  }
  throw new Error(`Unknown DB_DRIVER: ${driver}. Use "mongo" or "mysql".`);
}
