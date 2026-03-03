import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { ensureDb } from "../_lib/db";
import { schema } from "../../server/db/index";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query;
  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "id parameter is verplicht" });
  }

  if (req.method === "GET") {
    return handleGet(id, res);
  }
  if (req.method === "PUT") {
    return handleUpdate(id, req, res);
  }
  if (req.method === "DELETE") {
    return handleDelete(id, res);
  }
  return res.status(405).json({ error: "Method not allowed" });
}

// GET /api/templates/:id
async function handleGet(id: string, res: VercelResponse) {
  try {
    const db = await ensureDb();
    const [template] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, id))
      .limit(1);

    if (!template) {
      return res.status(404).json({ error: "Template niet gevonden" });
    }

    return res.json(template);
  } catch (error: any) {
    console.error("Get template error:", error);
    return res.status(500).json({ error: error.message });
  }
}

// PUT /api/templates/:id
async function handleUpdate(id: string, req: VercelRequest, res: VercelResponse) {
  try {
    const { name, definition } = req.body;
    const db = await ensureDb();

    await db
      .update(schema.templates)
      .set({
        ...(name && { name }),
        ...(definition && { definition }),
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.templates.id, id));

    const [updated] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, id))
      .limit(1);

    if (!updated) {
      return res.status(404).json({ error: "Template niet gevonden" });
    }

    return res.json(updated);
  } catch (error: any) {
    console.error("Update template error:", error);
    return res.status(500).json({ error: error.message });
  }
}

// DELETE /api/templates/:id
async function handleDelete(id: string, res: VercelResponse) {
  try {
    const db = await ensureDb();
    const [template] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, id))
      .limit(1);

    if (!template) {
      return res.status(404).json({ error: "Template niet gevonden" });
    }

    if (template.type === "code") {
      return res.status(403).json({ error: "Code-based templates kunnen niet verwijderd worden" });
    }

    await db
      .delete(schema.templates)
      .where(eq(schema.templates.id, id));

    return res.json({ ok: true });
  } catch (error: any) {
    console.error("Delete template error:", error);
    return res.status(500).json({ error: error.message });
  }
}
