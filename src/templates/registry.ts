import type { ComponentType } from "react";
import type { TemplateRegistryEntry, BannerTemplateProps } from "@/types/template-types";
import type { TemplateDefinition } from "@/types/template-definition";
import { telecombinatiConfig } from "./telecombinatie/config";
import { TelecombinatieBanner } from "./telecombinatie/TelecombinatieBanner";
import { TelecombinatieFotoBanner } from "./telecombinatie/TelecombinatieFotoBanner";

// ─── Code-based component registry ─────────────────────────
// Maps component IDs (from database) to React components.
// Used when template.type === "code".

export const codeComponentRegistry: Record<string, ComponentType<BannerTemplateProps>> = {
  paars: TelecombinatieBanner,
  foto: TelecombinatieFotoBanner,
};

// ─── Static template registry (backward compatibility) ─────
// Used when app runs without database connection.

export const templateRegistry: Record<string, TemplateRegistryEntry> = {
  telecombinatie: {
    config: telecombinatiConfig,
    templates: [
      {
        id: "paars",
        name: "Paars",
        component: TelecombinatieBanner,
      },
      {
        id: "foto",
        name: "Foto",
        component: TelecombinatieFotoBanner,
      },
    ],
    defaultTemplateId: "paars",
  },
};

export function getTemplate(slug: string): TemplateRegistryEntry | undefined {
  return templateRegistry[slug];
}

export function getAllTenants(): Array<{ slug: string; name: string }> {
  return Object.entries(templateRegistry).map(([slug, entry]) => ({
    slug,
    name: entry.config.tenantName,
  }));
}

// ─── Resolve component for a code-based template ───────────

export function getCodeComponent(componentId: string): ComponentType<BannerTemplateProps> | undefined {
  return codeComponentRegistry[componentId];
}
