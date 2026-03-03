import type { VercelRequest, VercelResponse } from "@vercel/node";
import { ensureDb } from "../_lib/db";
import { schema } from "../../server/db/index";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const db = await ensureDb();
    const all = await db
      .select({
        id: schema.tenants.id,
        slug: schema.tenants.slug,
        name: schema.tenants.name,
      })
      .from(schema.tenants);

    return res.json(all);
  } catch (error: any) {
    console.error("List tenants error:", error);
    return res.status(500).json({ error: error.message });
  }
}
