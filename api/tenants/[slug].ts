import type { VercelRequest, VercelResponse } from "@vercel/node";
import { eq } from "drizzle-orm";
import { ensureDb } from "../_lib/db";
import { schema } from "../../server/db/index";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { slug } = req.query;
  if (!slug || typeof slug !== "string") {
    return res.status(400).json({ error: "slug parameter is verplicht" });
  }

  try {
    const db = await ensureDb();
    const [tenant] = await db
      .select()
      .from(schema.tenants)
      .where(eq(schema.tenants.slug, slug))
      .limit(1);

    if (!tenant) {
      return res.status(404).json({ error: "Tenant niet gevonden" });
    }

    // Don't expose access code
    const { accessCode, ...safe } = tenant;
    return res.json(safe);
  } catch (error: any) {
    console.error("Get tenant error:", error);
    return res.status(500).json({ error: error.message });
  }
}
