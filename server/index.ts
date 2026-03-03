import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { generateContent } from "./generate.js";
import { initDatabase } from "./db/init.js";
import { templateRoutes } from "./routes/templates.js";
import { tenantRoutes } from "./routes/tenants.js";
import { uploadRoutes } from "./routes/uploads.js";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// ─── API Routes ────────────────────────────────────────────

// AI Content Generation
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, tenantSlug } = req.body;

    if (!prompt || !tenantSlug) {
      res.status(400).json({ error: "prompt en tenantSlug zijn verplicht" });
      return;
    }

    const result = await generateContent(prompt, tenantSlug);
    res.json(result);
  } catch (error: any) {
    console.error("Generate error:", error);
    res.status(500).json({ error: error.message || "Er ging iets mis bij het genereren" });
  }
});

// Tenant & Template routes
app.use("/api/tenants", tenantRoutes);
app.use("/api/templates", templateRoutes);
app.use("/api/uploads", uploadRoutes);

// ─── Start ─────────────────────────────────────────────────

async function start() {
  await initDatabase();

  app.listen(PORT, () => {
    console.log(`Server draait op http://localhost:${PORT}`);
  });
}

start();
