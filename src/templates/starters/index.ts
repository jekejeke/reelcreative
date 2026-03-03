import type { TemplateDefinition } from "@/types/template-definition";
import { boldHeaderPhoto } from "./bold-header-photo";
import { fullBleedPhoto } from "./full-bleed-photo";
import { splitLayout } from "./split-layout";
import { minimalQuote } from "./minimal-quote";
import { productSpotlight } from "./product-spotlight";

/**
 * 5 starter template definitions.
 * These can be cloned by tenants and customized via the template editor.
 * All positions are in percentages (0-100) so they work across aspect ratios.
 */
export const starterTemplates: TemplateDefinition[] = [
  boldHeaderPhoto,
  fullBleedPhoto,
  splitLayout,
  minimalQuote,
  productSpotlight,
];

export {
  boldHeaderPhoto,
  fullBleedPhoto,
  splitLayout,
  minimalQuote,
  productSpotlight,
};
