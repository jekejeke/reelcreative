import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { ensureDb } from "../_lib/db";
import { schema } from "../../server/db/index";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === "GET") {
    return handleList(req, res);
  }
  if (req.method === "POST") {
    return handleCreate(req, res);
  }
  return res.status(405).json({ error: "Method not allowed" });
}

// GET /api/templates?tenantId=xxx
async function handleList(req: VercelRequest, res: VercelResponse) {
  try {
    const { tenantId } = req.query;
    if (!tenantId || typeof tenantId !== "string") {
      return res.status(400).json({ error: "tenantId query parameter is verplicht" });
    }

    const db = await ensureDb();
    const all = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.tenantId, tenantId));

    return res.json(all);
  } catch (error: any) {
    console.error("List templates error:", error);
    return res.status(500).json({ error: error.message });
  }
}

// POST /api/templates
async function handleCreate(req: VercelRequest, res: VercelResponse) {
  try {
    const { tenantId, name, definition } = req.body;

    if (!tenantId || !name || !definition) {
      return res.status(400).json({ error: "tenantId, name en definition zijn verplicht" });
    }

    const db = await ensureDb();
    const id = `tmpl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

    await db.insert(schema.templates).values({
      id,
      tenantId,
      name,
      type: "custom",
      definition,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    const [created] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, id))
      .limit(1);

    return res.status(201).json(created);
  } catch (error: any) {
    console.error("Create template error:", error);
    return res.status(500).json({ error: error.message });
  }
}
