import type { AspectRatio } from "./template-types";

// ─── Template Definition ───────────────────────────────────
// JSON-serializable format for custom templates.
// All positions/sizes are in percentages (0-100) of the canvas,
// so they scale automatically across aspect ratios.

export interface TemplateDefinition {
  id: string;
  name: string;
  baseWidth: number;  // Always 1080
  baseHeight: number; // Default height (e.g., 1080 for 1:1)

  background: TemplateBackground;
  layers: TemplateLayer[];
}

// ─── Background ────────────────────────────────────────────

export type TemplateBackground =
  | { type: "solid"; color: string }
  | { type: "gradient"; direction: string; stops: string[] }
  | { type: "image"; imageUrl: string; overlay?: string };

// ─── Layers ────────────────────────────────────────────────

export type TemplateLayer =
  | TextLayer
  | ImageLayer
  | ShapeLayer
  | LogoLayer;

export type LayerType = TemplateLayer["type"];

// Shared properties for all layers
interface BaseLayer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number; // 0-100

  // Position & size as percentage of canvas (0-100)
  x: number;
  y: number;
  width: number;
  height: number;

  // Optional per-ratio overrides
  ratioOverrides?: Partial<Record<AspectRatio, RatioOverride>>;
}

// What can be overridden per aspect ratio
export interface RatioOverride {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fontSize?: number;
  visible?: boolean;
}

// ─── Text Layer ────────────────────────────────────────────

export interface TextLayer extends BaseLayer {
  type: "text";

  // Which BannerData field fills this text, or "custom" for static text
  binding: "headerText" | "subText" | "custom";
  customText?: string; // Used when binding is "custom"

  // Typography (font family comes from brand kit, not editable here)
  fontType: "heading" | "body"; // Which brand kit font to use
  fontSize: number;             // In px at 1080px base width
  fontWeight: number;
  color: string;
  textAlign: "left" | "center" | "right";
  lineHeight: number;
  textShadow?: string;
}

// ─── Image Layer ───────────────────────────────────────────

export interface ImageLayer extends BaseLayer {
  type: "image";

  // "userImage" binds to the uploaded image, "static" uses a fixed URL
  binding: "userImage" | "static";
  staticUrl?: string;

  objectFit: "cover" | "contain" | "fill";
  borderRadius: number; // In px
}

// ─── Shape Layer ───────────────────────────────────────────

export interface ShapeLayer extends BaseLayer {
  type: "shape";
  shape: "rectangle" | "circle" | "gradient-overlay";

  fill: string;
  borderRadius: number; // In px (for rectangle)

  // For gradient-overlay shape
  gradientDirection?: string;
  gradientStops?: string[];
}

// ─── Logo Layer ────────────────────────────────────────────

export interface LogoLayer extends BaseLayer {
  type: "logo";
  // Uses the tenant's logo from config — no additional config needed
}

// ─── Helper: Create default layers ─────────────────────────

let layerCounter = 0;
function nextId() {
  return `layer_${Date.now()}_${++layerCounter}`;
}

export function createDefaultTextLayer(partial?: Partial<TextLayer>): TextLayer {
  return {
    id: nextId(),
    name: "Tekst",
    type: "text",
    visible: true,
    locked: false,
    opacity: 100,
    x: 10,
    y: 40,
    width: 80,
    height: 20,
    binding: "headerText",
    fontType: "heading",
    fontSize: 52,
    fontWeight: 700,
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 1.2,
    ...partial,
  };
}

export function createDefaultImageLayer(partial?: Partial<ImageLayer>): ImageLayer {
  return {
    id: nextId(),
    name: "Afbeelding",
    type: "image",
    visible: true,
    locked: false,
    opacity: 100,
    x: 10,
    y: 5,
    width: 80,
    height: 50,
    binding: "userImage",
    objectFit: "contain",
    borderRadius: 0,
    ...partial,
  };
}

export function createDefaultShapeLayer(partial?: Partial<ShapeLayer>): ShapeLayer {
  return {
    id: nextId(),
    name: "Vorm",
    type: "shape",
    visible: true,
    locked: false,
    opacity: 100,
    x: 0,
    y: 50,
    width: 100,
    height: 50,
    shape: "gradient-overlay",
    fill: "rgba(0,0,0,0.5)",
    borderRadius: 0,
    gradientDirection: "to top",
    gradientStops: ["rgba(0,0,0,0.7) 0%", "rgba(0,0,0,0) 100%"],
    ...partial,
  };
}

export function createDefaultLogoLayer(partial?: Partial<LogoLayer>): LogoLayer {
  return {
    id: nextId(),
    name: "Logo",
    type: "logo",
    visible: true,
    locked: false,
    opacity: 100,
    x: 35,
    y: 90,
    width: 30,
    height: 6,
    ...partial,
  };
}

// ─── Helper: Create empty template definition ──────────────

export function createEmptyDefinition(name: string = "Nieuw Template"): TemplateDefinition {
  return {
    id: `def_${Date.now()}`,
    name,
    baseWidth: 1080,
    baseHeight: 1080,
    background: { type: "solid", color: "#1a1a1a" },
    layers: [],
  };
}
