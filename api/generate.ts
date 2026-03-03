import type { VercelRequest, VercelResponse } from "@vercel/node";
import { generateContent } from "../server/generate";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { prompt, tenantSlug } = req.body;

    if (!prompt || !tenantSlug) {
      return res.status(400).json({ error: "prompt en tenantSlug zijn verplicht" });
    }

    const result = await generateContent(prompt, tenantSlug);
    return res.json(result);
  } catch (error: any) {
    console.error("Generate error:", error);
    return res.status(500).json({ error: error.message || "Er ging iets mis bij het genereren" });
  }
}
