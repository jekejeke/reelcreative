import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// ─── Tenants ───────────────────────────────────────────────
export const tenants = sqliteTable("tenants", {
  id: text("id").primaryKey(), // UUID
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  profileImage: text("profile_image"),
  profileUsername: text("profile_username"),
  colors: text("colors", { mode: "json" }).$type<{
    primary: string;
    secondary: string;
    background: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
  }>(),
  fonts: text("fonts", { mode: "json" }).$type<{
    heading: string;
    body: string;
  }>(),
  placeholders: text("placeholders", { mode: "json" }).$type<{
    headerText: string;
    subText: string;
    caption: string;
  }>(),
  accessCode: text("access_code"), // Hashed access code for tenant auth
  createdAt: text("created_at").notNull().$defaultFn(() => new Date().toISOString()),
});

// ─── Templates ─────────────────────────────────────────────
export const templates = sqliteTable("templates", {
  id: text("id").primaryKey(), // UUID
  tenantId: text("tenant_id").notNull().references(() => tenants.id),
  name: text("name").notNull(),
  type: text("type", { enum: ["code", "custom", "starter"] }).notNull().default("custom"),
  // For code-based templates: the component ID (e.g., "paars", "foto")
  codeComponentId: text("code_component_id"),
  // For custom/starter templates: JSON definition
  definition: text("definition", { mode: "json" }).$type<Record<string, any>>(),
  thumbnailUrl: text("thumbnail_url"),
  isDefault: integer("is_default", { mode: "boolean" }).notNull().default(false),
  createdAt: text("created_at").notNull().$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").notNull().$defaultFn(() => new Date().toISOString()),
});

// ─── Projects ──────────────────────────────────────────────
export const projects = sqliteTable("projects", {
  id: text("id").primaryKey(), // UUID
  tenantId: text("tenant_id").notNull().references(() => tenants.id),
  templateId: text("template_id").notNull().references(() => templates.id),
  name: text("name").notNull(),
  type: text("type", { enum: ["single", "carousel"] }).notNull().default("single"),
  aspectRatio: text("aspect_ratio").notNull().default("1:1"),
  sharedCaption: text("shared_caption").default(""),
  createdAt: text("created_at").notNull().$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").notNull().$defaultFn(() => new Date().toISOString()),
});

// ─── Project Cards ─────────────────────────────────────────
export const projectCards = sqliteTable("project_cards", {
  id: text("id").primaryKey(), // UUID
  projectId: text("project_id").notNull().references(() => projects.id),
  cardIndex: integer("card_index").notNull().default(0),
  headerText: text("header_text").default(""),
  subText: text("sub_text").default(""),
  imageUrl: text("image_url"),
  caption: text("caption").default(""),
  createdAt: text("created_at").notNull().$defaultFn(() => new Date().toISOString()),
});

// ─── Type exports for use in API routes ────────────────────
export type Tenant = typeof tenants.$inferSelect;
export type NewTenant = typeof tenants.$inferInsert;
export type Template = typeof templates.$inferSelect;
export type NewTemplate = typeof templates.$inferInsert;
export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type ProjectCard = typeof projectCards.$inferSelect;
export type NewProjectCard = typeof projectCards.$inferInsert;
