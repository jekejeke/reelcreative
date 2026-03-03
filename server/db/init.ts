import { getDb } from "./index.js";
import { seedDatabase } from "./seed.js";
import { sql } from "drizzle-orm";

/**
 * Initializes the database: creates tables if they don't exist and seeds initial data.
 */
export async function initDatabase() {
  const db = getDb();

  console.log("[db] Initializing database...");

  // Create tables using raw SQL (for local development without migrations)
  await db.run(sql`
    CREATE TABLE IF NOT EXISTS tenants (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      logo_url TEXT,
      profile_image TEXT,
      profile_username TEXT,
      colors TEXT,
      fonts TEXT,
      placeholders TEXT,
      access_code TEXT,
      created_at TEXT NOT NULL
    )
  `);

  await db.run(sql`
    CREATE TABLE IF NOT EXISTS templates (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL REFERENCES tenants(id),
      name TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'custom',
      code_component_id TEXT,
      definition TEXT,
      thumbnail_url TEXT,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  await db.run(sql`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL REFERENCES tenants(id),
      template_id TEXT NOT NULL REFERENCES templates(id),
      name TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'single',
      aspect_ratio TEXT NOT NULL DEFAULT '1:1',
      shared_caption TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  await db.run(sql`
    CREATE TABLE IF NOT EXISTS project_cards (
      id TEXT PRIMARY KEY,
      project_id TEXT NOT NULL REFERENCES projects(id),
      card_index INTEGER NOT NULL DEFAULT 0,
      header_text TEXT DEFAULT '',
      sub_text TEXT DEFAULT '',
      image_url TEXT,
      caption TEXT DEFAULT '',
      created_at TEXT NOT NULL
    )
  `);

  console.log("[db] Tables ready.");

  // Seed initial data
  await seedDatabase();

  console.log("[db] Database initialized.");
}
