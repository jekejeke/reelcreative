import { Router } from "express";
import { getDb, schema } from "../db/index.js";
import { eq } from "drizzle-orm";

export const tenantRoutes = Router();

// GET /api/tenants — List all tenants
tenantRoutes.get("/", async (_req, res) => {
  try {
    const db = getDb();
    const all = await db.select({
      id: schema.tenants.id,
      slug: schema.tenants.slug,
      name: schema.tenants.name,
    }).from(schema.tenants);

    res.json(all);
  } catch (error: any) {
    console.error("List tenants error:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/tenants/:slug — Get tenant by slug (includes full config)
tenantRoutes.get("/:slug", async (req, res) => {
  try {
    const db = getDb();
    const [tenant] = await db
      .select()
      .from(schema.tenants)
      .where(eq(schema.tenants.slug, req.params.slug))
      .limit(1);

    if (!tenant) {
      res.status(404).json({ error: "Tenant niet gevonden" });
      return;
    }

    // Don't expose access code
    const { accessCode, ...safe } = tenant;
    res.json(safe);
  } catch (error: any) {
    console.error("Get tenant error:", error);
    res.status(500).json({ error: error.message });
  }
});
