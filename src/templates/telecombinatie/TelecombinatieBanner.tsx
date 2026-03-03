import type { BannerTemplateProps, AspectRatio } from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";

/**
 * Layout config per aspect ratio.
 * De achtergrond.png bevat het decoratieve hoekelement + logo onderaan.
 * We plaatsen de foto gecentreerd (met padding) en de tekst eronder.
 */
function getLayout(aspectRatio: AspectRatio) {
  const dims = ASPECT_RATIOS[aspectRatio];
  const w = dims.width;
  const h = dims.height;

  switch (aspectRatio) {
    case "1:1":
      return {
        imagePaddingX: Math.round(w * 0.15),
        imageTop: Math.round(h * 0.08),
        imageHeight: Math.round(h * 0.52),
        textTop: Math.round(h * 0.63),
        headerSize: 52,
        subTextSize: 32,
      };
    case "4:5":
      return {
        imagePaddingX: Math.round(w * 0.15),
        imageTop: Math.round(h * 0.07),
        imageHeight: Math.round(h * 0.50),
        textTop: Math.round(h * 0.60),
        headerSize: 52,
        subTextSize: 32,
      };
    case "9:16":
      return {
        imagePaddingX: Math.round(w * 0.12),
        imageTop: Math.round(h * 0.06),
        imageHeight: Math.round(h * 0.45),
        textTop: Math.round(h * 0.54),
        headerSize: 56,
        subTextSize: 34,
      };
  }
}

export function TelecombinatieBanner({
  config,
  data,
  aspectRatio,
}: BannerTemplateProps) {
  const dims = ASPECT_RATIOS[aspectRatio];
  const layout = getLayout(aspectRatio);
  const hasImage = !!data.imageUrl;
  const headerText = data.headerText || config.placeholders.headerText;
  const subText = data.subText || config.placeholders.subText;
  const isPlaceholder = !data.headerText && !data.subText;

  const imageWidth = dims.width - layout.imagePaddingX * 2;

  return (
    <div
      style={{
        width: dims.width,
        height: dims.height,
        position: "relative",
        overflow: "hidden",
        backgroundColor: config.colors.primary,
      }}
    >
      {/* Achtergrond afbeelding (bevat decoratief element + logo) */}
      {config.backgroundImage && (
        <img
          src={config.backgroundImage}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Gecentreerde foto */}
      <div
        style={{
          position: "absolute",
          top: layout.imageTop,
          left: layout.imagePaddingX,
          width: imageWidth,
          height: layout.imageHeight,
          overflow: "hidden",
        }}
      >
        {hasImage ? (
          <img
            src={data.imageUrl!}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "center",
              display: "block",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px dashed rgba(255,255,255,0.3)",
            }}
          >
            <div style={{ textAlign: "center", color: "rgba(255,255,255,0.5)" }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                style={{ width: 64, height: 64, margin: "0 auto 12px" }}
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="9" cy="9" r="2" />
                <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
              </svg>
              <span style={{ fontSize: 24, fontFamily: config.fonts.body }}>
                Upload een afbeelding
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Logo uit achtergrond verbergen bij 9:16 */}
      {aspectRatio === "9:16" && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: Math.round(dims.height * 0.07),
            backgroundColor: config.colors.primary,
          }}
        />
      )}

      {/* Tekst: titel + ondertitel */}
      <div
        style={{
          position: "absolute",
          top: layout.textTop,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: `0 ${layout.imagePaddingX}px`,
        }}
      >
        <h2
          style={{
            color: isPlaceholder ? "rgba(255,255,255,0.4)" : config.colors.textPrimary,
            fontFamily: config.fonts.heading,
            fontSize: layout.headerSize,
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 12,
          }}
        >
          {headerText}
        </h2>
        <p
          style={{
            color: isPlaceholder ? "rgba(255,255,255,0.3)" : config.colors.textSecondary,
            fontFamily: config.fonts.body,
            fontSize: layout.subTextSize,
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          {subText}
        </p>
      </div>
    </div>
  );
}
