import "dotenv/config";
import { getDb } from "../../server/db/index";
import { initDatabase } from "../../server/db/init";

let initialized = false;

/**
 * Ensures the database is ready for use in a serverless context.
 * Runs table creation + seed on first cold start, then caches.
 */
export async function ensureDb() {
  const db = getDb();

  if (!initialized) {
    await initDatabase();
    initialized = true;
  }

  return db;
}
