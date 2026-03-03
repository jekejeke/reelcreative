import type { TemplateConfig, BannerData, AspectRatio } from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";
import type {
  TemplateDefinition,
  TemplateLayer,
  TextLayer,
  ImageLayer,
  ShapeLayer,
  LogoLayer,
  RatioOverride,
} from "@/types/template-definition";

interface DynamicBannerRendererProps {
  definition: TemplateDefinition;
  config: TemplateConfig;
  data: BannerData;
  aspectRatio: AspectRatio;
}

/**
 * Renders a TemplateDefinition as DOM elements at exact pixel dimensions.
 * This replaces hardcoded template components for custom/starter templates.
 * Export via html-to-image works identically to code-based templates.
 */
export function DynamicBannerRenderer({
  definition,
  config,
  data,
  aspectRatio,
}: DynamicBannerRendererProps) {
  const dims = ASPECT_RATIOS[aspectRatio];

  return (
    <div
      style={{
        width: dims.width,
        height: dims.height,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <BackgroundRenderer background={definition.background} dims={dims} />

      {/* Layers in order (first = bottom, last = top) */}
      {definition.layers.map((layer) => {
        if (!layer.visible) return null;

        const resolved = resolveLayer(layer, aspectRatio);

        switch (resolved.type) {
          case "text":
            return (
              <TextLayerRenderer
                key={resolved.id}
                layer={resolved as TextLayer}
                config={config}
                data={data}
                dims={dims}
              />
            );
          case "image":
            return (
              <ImageLayerRenderer
                key={resolved.id}
                layer={resolved as ImageLayer}
                data={data}
                dims={dims}
              />
            );
          case "shape":
            return (
              <ShapeLayerRenderer
                key={resolved.id}
                layer={resolved as ShapeLayer}
                dims={dims}
              />
            );
          case "logo":
            return (
              <LogoLayerRenderer
                key={resolved.id}
                layer={resolved as LogoLayer}
                config={config}
                dims={dims}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

// ─── Helpers ───────────────────────────────────────────────

function resolveLayer<T extends TemplateLayer>(layer: T, aspectRatio: AspectRatio): T {
  const overrides = layer.ratioOverrides?.[aspectRatio];
  if (!overrides) return layer;

  // Check visibility override
  if (overrides.visible === false) {
    return { ...layer, visible: false };
  }

  return { ...layer, ...overrides };
}

function pct(value: number, total: number): number {
  return Math.round((value / 100) * total);
}

// ─── Background Renderer ───────────────────────────────────

function BackgroundRenderer({
  background,
  dims,
}: {
  background: TemplateDefinition["background"];
  dims: { width: number; height: number };
}) {
  const base: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  };

  switch (background.type) {
    case "solid":
      return <div style={{ ...base, backgroundColor: background.color }} />;
    case "gradient":
      return (
        <div
          style={{
            ...base,
            background: `linear-gradient(${background.direction}, ${background.stops.join(", ")})`,
          }}
        />
      );
    case "image":
      return (
        <>
          <img
            src={background.imageUrl}
            alt=""
            style={{ ...base, objectFit: "cover" }}
          />
          {background.overlay && (
            <div style={{ ...base, backgroundColor: background.overlay }} />
          )}
        </>
      );
    default:
      return <div style={{ ...base, backgroundColor: "#1a1a1a" }} />;
  }
}

// ─── Text Layer Renderer ───────────────────────────────────

function TextLayerRenderer({
  layer,
  config,
  data,
  dims,
}: {
  layer: TextLayer;
  config: TemplateConfig;
  data: BannerData;
  dims: { width: number; height: number };
}) {
  // Resolve text content based on binding
  let text: string;
  let isPlaceholder = false;

  switch (layer.binding) {
    case "headerText":
      text = data.headerText || config.placeholders.headerText;
      isPlaceholder = !data.headerText;
      break;
    case "subText":
      text = data.subText || config.placeholders.subText;
      isPlaceholder = !data.subText;
      break;
    case "custom":
      text = layer.customText || "";
      break;
    default:
      text = "";
  }

  // Resolve font from brand kit
  const fontFamily = layer.fontType === "heading" ? config.fonts.heading : config.fonts.body;

  return (
    <div
      style={{
        position: "absolute",
        left: pct(layer.x, dims.width),
        top: pct(layer.y, dims.height),
        width: pct(layer.width, dims.width),
        height: pct(layer.height, dims.height),
        display: "flex",
        alignItems: "center",
        opacity: layer.opacity / 100,
      }}
    >
      <div
        style={{
          width: "100%",
          color: isPlaceholder
            ? `${layer.color}66` // 40% opacity for placeholder
            : layer.color,
          fontFamily,
          fontSize: layer.fontSize,
          fontWeight: layer.fontWeight,
          textAlign: layer.textAlign,
          lineHeight: layer.lineHeight,
          textShadow: layer.textShadow || "none",
          wordWrap: "break-word",
          overflowWrap: "break-word",
        }}
      >
        {text}
      </div>
    </div>
  );
}

// ─── Image Layer Renderer ──────────────────────────────────

function ImageLayerRenderer({
  layer,
  data,
  dims,
}: {
  layer: ImageLayer;
  data: BannerData;
  dims: { width: number; height: number };
}) {
  const imageUrl = layer.binding === "userImage" ? data.imageUrl : layer.staticUrl;

  return (
    <div
      style={{
        position: "absolute",
        left: pct(layer.x, dims.width),
        top: pct(layer.y, dims.height),
        width: pct(layer.width, dims.width),
        height: pct(layer.height, dims.height),
        overflow: "hidden",
        borderRadius: layer.borderRadius,
        opacity: layer.opacity / 100,
      }}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: layer.objectFit,
            objectPosition: "center",
            display: "block",
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px dashed rgba(255,255,255,0.2)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1.5"
            style={{ width: 48, height: 48 }}
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
      )}
    </div>
  );
}

// ─── Shape Layer Renderer ──────────────────────────────────

function ShapeLayerRenderer({
  layer,
  dims,
}: {
  layer: ShapeLayer;
  dims: { width: number; height: number };
}) {
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    left: pct(layer.x, dims.width),
    top: pct(layer.y, dims.height),
    width: pct(layer.width, dims.width),
    height: pct(layer.height, dims.height),
    opacity: layer.opacity / 100,
    pointerEvents: "none",
  };

  switch (layer.shape) {
    case "rectangle":
      return (
        <div
          style={{
            ...baseStyle,
            backgroundColor: layer.fill,
            borderRadius: layer.borderRadius,
          }}
        />
      );
    case "circle":
      return (
        <div
          style={{
            ...baseStyle,
            backgroundColor: layer.fill,
            borderRadius: "50%",
          }}
        />
      );
    case "gradient-overlay":
      return (
        <div
          style={{
            ...baseStyle,
            background: layer.gradientStops
              ? `linear-gradient(${layer.gradientDirection || "to top"}, ${layer.gradientStops.join(", ")})`
              : layer.fill,
          }}
        />
      );
    default:
      return null;
  }
}

// ─── Logo Layer Renderer ───────────────────────────────────

function LogoLayerRenderer({
  layer,
  config,
  dims,
}: {
  layer: LogoLayer;
  config: TemplateConfig;
  dims: { width: number; height: number };
}) {
  if (!config.logo) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: pct(layer.x, dims.width),
        top: pct(layer.y, dims.height),
        width: pct(layer.width, dims.width),
        height: pct(layer.height, dims.height),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: layer.opacity / 100,
      }}
    >
      <img
        src={config.logo}
        alt=""
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}
