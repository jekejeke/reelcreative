import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema.js";

let db: ReturnType<typeof createDb>;

function createDb() {
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL || "file:./data/local.db",
    authToken: process.env.TURSO_AUTH_TOKEN,
  });

  return drizzle(client, { schema });
}

export function getDb() {
  if (!db) {
    db = createDb();
  }
  return db;
}

export { schema };
