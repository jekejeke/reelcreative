import { Router } from "express";
import { getDb, schema } from "../db/index.js";
import { eq, and } from "drizzle-orm";

export const templateRoutes = Router();

// GET /api/templates?tenantId=xxx — List templates for a tenant
templateRoutes.get("/", async (req, res) => {
  try {
    const { tenantId } = req.query;
    if (!tenantId || typeof tenantId !== "string") {
      res.status(400).json({ error: "tenantId query parameter is verplicht" });
      return;
    }

    const db = getDb();
    const all = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.tenantId, tenantId));

    res.json(all);
  } catch (error: any) {
    console.error("List templates error:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/templates/:id — Get single template
templateRoutes.get("/:id", async (req, res) => {
  try {
    const db = getDb();
    const [template] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, req.params.id))
      .limit(1);

    if (!template) {
      res.status(404).json({ error: "Template niet gevonden" });
      return;
    }

    res.json(template);
  } catch (error: any) {
    console.error("Get template error:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/templates — Create new custom template
templateRoutes.post("/", async (req, res) => {
  try {
    const { tenantId, name, definition } = req.body;

    if (!tenantId || !name || !definition) {
      res.status(400).json({ error: "tenantId, name en definition zijn verplicht" });
      return;
    }

    const db = getDb();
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

    res.status(201).json(created);
  } catch (error: any) {
    console.error("Create template error:", error);
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/templates/:id — Update template
templateRoutes.put("/:id", async (req, res) => {
  try {
    const { name, definition } = req.body;
    const db = getDb();

    await db
      .update(schema.templates)
      .set({
        ...(name && { name }),
        ...(definition && { definition }),
        updatedAt: new Date().toISOString(),
      })
      .where(eq(schema.templates.id, req.params.id));

    const [updated] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, req.params.id))
      .limit(1);

    if (!updated) {
      res.status(404).json({ error: "Template niet gevonden" });
      return;
    }

    res.json(updated);
  } catch (error: any) {
    console.error("Update template error:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/templates/:id — Delete template (only custom templates)
templateRoutes.delete("/:id", async (req, res) => {
  try {
    const db = getDb();
    const [template] = await db
      .select()
      .from(schema.templates)
      .where(eq(schema.templates.id, req.params.id))
      .limit(1);

    if (!template) {
      res.status(404).json({ error: "Template niet gevonden" });
      return;
    }

    if (template.type === "code") {
      res.status(403).json({ error: "Code-based templates kunnen niet verwijderd worden" });
      return;
    }

    await db
      .delete(schema.templates)
      .where(eq(schema.templates.id, req.params.id));

    res.json({ ok: true });
  } catch (error: any) {
    console.error("Delete template error:", error);
    res.status(500).json({ error: error.message });
  }
});
