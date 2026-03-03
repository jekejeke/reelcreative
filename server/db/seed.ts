import { getDb, schema } from "./index.js";
import { eq } from "drizzle-orm";

/**
 * Seeds the database with existing tenant and template data.
 * Safe to run multiple times — skips if data already exists.
 */
export async function seedDatabase() {
  const db = getDb();

  // Check if Telecombinatie tenant already exists
  const existing = await db
    .select()
    .from(schema.tenants)
    .where(eq(schema.tenants.slug, "telecombinatie"))
    .limit(1);

  if (existing.length > 0) {
    console.log("[seed] Database already seeded, skipping.");
    return;
  }

  console.log("[seed] Seeding database with initial data...");

  const tenantId = "tenant_telecombinatie";

  // Insert Telecombinatie tenant
  await db.insert(schema.tenants).values({
    id: tenantId,
    slug: "telecombinatie",
    name: "Telecombinatie",
    logoUrl: null, // Code-based templates handle assets internally
    profileImage: "",
    profileUsername: "telecombinatie_oldenzaal",
    colors: {
      primary: "#790f64",
      secondary: "#5a0b4b",
      background: "#790f64",
      textPrimary: "#ffffff",
      textSecondary: "#ffffff",
      accent: "#f59e0b",
    },
    fonts: {
      heading: "'Roboto Slab', serif",
      body: "'Roboto Slab', serif",
    },
    placeholders: {
      headerText: "Dit is een titel",
      subText: "Dit is een ondertitel",
      caption: "Schrijf hier je social media caption...",
    },
  });

  // Insert code-based templates
  await db.insert(schema.templates).values([
    {
      id: "tmpl_telecombinatie_paars",
      tenantId,
      name: "Paars",
      type: "code",
      codeComponentId: "paars",
      isDefault: true,
    },
    {
      id: "tmpl_telecombinatie_foto",
      tenantId,
      name: "Foto",
      type: "code",
      codeComponentId: "foto",
      isDefault: false,
    },
  ]);

  // Insert starter templates (available for cloning by any tenant)
  await db.insert(schema.templates).values(
    getStarterTemplates(tenantId)
  );

  console.log("[seed] Database seeded successfully.");
}

// ─── Starter Template Definitions ─────────────────────────────

function getStarterTemplates(tenantId: string) {
  return [
    {
      id: "starter_bold_header_photo",
      tenantId,
      name: "Bold Header + Foto",
      type: "starter" as const,
      definition: {
        id: "starter_bold_header_photo",
        name: "Bold Header + Foto",
        baseWidth: 1080,
        baseHeight: 1080,
        background: { type: "solid", color: "#1a1a2e" },
        layers: [
          { id: "s1_image", name: "Foto", type: "image", visible: true, locked: false, opacity: 100, x: 10, y: 6, width: 80, height: 52, binding: "userImage", objectFit: "contain", borderRadius: 0 },
          { id: "s1_gradient", name: "Gradient", type: "shape", visible: true, locked: false, opacity: 100, x: 0, y: 50, width: 100, height: 50, shape: "gradient-overlay", fill: "rgba(0,0,0,0.5)", borderRadius: 0, gradientDirection: "to top", gradientStops: ["rgba(26,26,46,1) 0%", "rgba(26,26,46,0) 100%"] },
          { id: "s1_header", name: "Titel", type: "text", visible: true, locked: false, opacity: 100, x: 8, y: 60, width: 84, height: 16, binding: "headerText", fontType: "heading", fontSize: 56, fontWeight: 700, color: "#ffffff", textAlign: "center", lineHeight: 1.15 },
          { id: "s1_subtext", name: "Ondertitel", type: "text", visible: true, locked: false, opacity: 100, x: 12, y: 78, width: 76, height: 10, binding: "subText", fontType: "body", fontSize: 28, fontWeight: 400, color: "#cccccc", textAlign: "center", lineHeight: 1.4 },
          { id: "s1_logo", name: "Logo", type: "logo", visible: true, locked: false, opacity: 80, x: 35, y: 91, width: 30, height: 5 },
        ],
      },
    },
    {
      id: "starter_full_bleed_photo",
      tenantId,
      name: "Volledig Beeld Foto",
      type: "starter" as const,
      definition: {
        id: "starter_full_bleed_photo",
        name: "Volledig Beeld Foto",
        baseWidth: 1080,
        baseHeight: 1080,
        background: { type: "solid", color: "#000000" },
        layers: [
          { id: "s2_image", name: "Foto", type: "image", visible: true, locked: false, opacity: 100, x: 0, y: 0, width: 100, height: 100, binding: "userImage", objectFit: "cover", borderRadius: 0 },
          { id: "s2_gradient", name: "Gradient overlay", type: "shape", visible: true, locked: false, opacity: 100, x: 0, y: 40, width: 100, height: 60, shape: "gradient-overlay", fill: "rgba(0,0,0,0.6)", borderRadius: 0, gradientDirection: "to top", gradientStops: ["rgba(0,0,0,0.85) 0%", "rgba(0,0,0,0) 100%"] },
          { id: "s2_header", name: "Titel", type: "text", visible: true, locked: false, opacity: 100, x: 6, y: 72, width: 88, height: 14, binding: "headerText", fontType: "heading", fontSize: 52, fontWeight: 700, color: "#ffffff", textAlign: "left", lineHeight: 1.2 },
          { id: "s2_subtext", name: "Ondertitel", type: "text", visible: true, locked: false, opacity: 100, x: 6, y: 86, width: 70, height: 8, binding: "subText", fontType: "body", fontSize: 24, fontWeight: 400, color: "#dddddd", textAlign: "left", lineHeight: 1.4 },
          { id: "s2_logo", name: "Logo", type: "logo", visible: true, locked: false, opacity: 70, x: 72, y: 92, width: 22, height: 4 },
        ],
      },
    },
    {
      id: "starter_split_layout",
      tenantId,
      name: "Split Layout",
      type: "starter" as const,
      definition: {
        id: "starter_split_layout",
        name: "Split Layout",
        baseWidth: 1080,
        baseHeight: 1080,
        background: { type: "solid", color: "#f5f0eb" },
        layers: [
          { id: "s3_image", name: "Foto", type: "image", visible: true, locked: false, opacity: 100, x: 0, y: 0, width: 50, height: 100, binding: "userImage", objectFit: "cover", borderRadius: 0, ratioOverrides: { "9:16": { x: 0, y: 0, width: 100, height: 45 } } },
          { id: "s3_textbg", name: "Tekstvlak", type: "shape", visible: true, locked: false, opacity: 100, x: 50, y: 0, width: 50, height: 100, shape: "rectangle", fill: "#f5f0eb", borderRadius: 0, ratioOverrides: { "9:16": { x: 0, y: 45, width: 100, height: 55 } } },
          { id: "s3_header", name: "Titel", type: "text", visible: true, locked: false, opacity: 100, x: 55, y: 30, width: 40, height: 18, binding: "headerText", fontType: "heading", fontSize: 44, fontWeight: 700, color: "#1a1a1a", textAlign: "left", lineHeight: 1.2, ratioOverrides: { "9:16": { x: 8, y: 50, width: 84, fontSize: 48 } } },
          { id: "s3_accent", name: "Accentlijn", type: "shape", visible: true, locked: false, opacity: 100, x: 55, y: 50, width: 10, height: 0.5, shape: "rectangle", fill: "#e67e22", borderRadius: 2, ratioOverrides: { "9:16": { x: 45, y: 66, width: 10 } } },
          { id: "s3_subtext", name: "Ondertitel", type: "text", visible: true, locked: false, opacity: 100, x: 55, y: 54, width: 40, height: 14, binding: "subText", fontType: "body", fontSize: 22, fontWeight: 400, color: "#555555", textAlign: "left", lineHeight: 1.5, ratioOverrides: { "9:16": { x: 10, y: 70, width: 80 } } },
          { id: "s3_logo", name: "Logo", type: "logo", visible: true, locked: false, opacity: 60, x: 62, y: 88, width: 26, height: 5, ratioOverrides: { "9:16": { x: 35, y: 92, width: 30 } } },
        ],
      },
    },
    {
      id: "starter_minimal_quote",
      tenantId,
      name: "Minimaal Citaat",
      type: "starter" as const,
      definition: {
        id: "starter_minimal_quote",
        name: "Minimaal Citaat",
        baseWidth: 1080,
        baseHeight: 1080,
        background: { type: "gradient", direction: "135deg", stops: ["#1a1a2e 0%", "#16213e 50%", "#0f3460 100%"] },
        layers: [
          { id: "s4_quote_mark", name: "Aanhalingsteken", type: "text", visible: true, locked: false, opacity: 15, x: 5, y: 10, width: 30, height: 25, binding: "custom", customText: "\u201C", fontType: "heading", fontSize: 300, fontWeight: 700, color: "#ffffff", textAlign: "left", lineHeight: 1 },
          { id: "s4_header", name: "Titel", type: "text", visible: true, locked: false, opacity: 100, x: 12, y: 30, width: 76, height: 30, binding: "headerText", fontType: "heading", fontSize: 48, fontWeight: 600, color: "#ffffff", textAlign: "center", lineHeight: 1.3 },
          { id: "s4_divider", name: "Scheidingslijn", type: "shape", visible: true, locked: false, opacity: 100, x: 42, y: 64, width: 16, height: 0.3, shape: "rectangle", fill: "#e67e22", borderRadius: 2 },
          { id: "s4_subtext", name: "Ondertitel", type: "text", visible: true, locked: false, opacity: 100, x: 15, y: 68, width: 70, height: 10, binding: "subText", fontType: "body", fontSize: 24, fontWeight: 400, color: "#aaaacc", textAlign: "center", lineHeight: 1.4 },
          { id: "s4_logo", name: "Logo", type: "logo", visible: true, locked: false, opacity: 50, x: 38, y: 90, width: 24, height: 5 },
        ],
      },
    },
    {
      id: "starter_product_spotlight",
      tenantId,
      name: "Product Spotlight",
      type: "starter" as const,
      definition: {
        id: "starter_product_spotlight",
        name: "Product Spotlight",
        baseWidth: 1080,
        baseHeight: 1080,
        background: { type: "solid", color: "#ffffff" },
        layers: [
          { id: "s5_topbar", name: "Accentbalk", type: "shape", visible: true, locked: false, opacity: 100, x: 0, y: 0, width: 100, height: 3, shape: "rectangle", fill: "#e67e22", borderRadius: 0 },
          { id: "s5_image", name: "Product foto", type: "image", visible: true, locked: false, opacity: 100, x: 15, y: 8, width: 70, height: 48, binding: "userImage", objectFit: "contain", borderRadius: 12 },
          { id: "s5_bottombg", name: "Ondervlak", type: "shape", visible: true, locked: false, opacity: 100, x: 0, y: 58, width: 100, height: 42, shape: "rectangle", fill: "#1a1a2e", borderRadius: 0 },
          { id: "s5_header", name: "Titel", type: "text", visible: true, locked: false, opacity: 100, x: 8, y: 62, width: 84, height: 14, binding: "headerText", fontType: "heading", fontSize: 46, fontWeight: 700, color: "#ffffff", textAlign: "center", lineHeight: 1.2 },
          { id: "s5_subtext", name: "Ondertitel", type: "text", visible: true, locked: false, opacity: 100, x: 10, y: 78, width: 80, height: 10, binding: "subText", fontType: "body", fontSize: 24, fontWeight: 400, color: "#cccccc", textAlign: "center", lineHeight: 1.5 },
          { id: "s5_logo", name: "Logo", type: "logo", visible: true, locked: false, opacity: 70, x: 36, y: 92, width: 28, height: 4 },
        ],
      },
    },
  ];
}
