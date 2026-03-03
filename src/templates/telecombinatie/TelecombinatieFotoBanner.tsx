import type { BannerTemplateProps, AspectRatio } from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";

function getLayout(aspectRatio: AspectRatio) {
  const dims = ASPECT_RATIOS[aspectRatio];
  const h = dims.height;

  switch (aspectRatio) {
    case "1:1":
      return {
        headerSize: 52,
        subTextSize: 32,
        textBottom: Math.round(h * 0.06),
        paddingX: Math.round(dims.width * 0.08),
      };
    case "4:5":
      return {
        headerSize: 52,
        subTextSize: 32,
        textBottom: Math.round(h * 0.06),
        paddingX: Math.round(dims.width * 0.08),
      };
    case "9:16":
      return {
        headerSize: 56,
        subTextSize: 34,
        textBottom: Math.round(h * 0.08),
        paddingX: Math.round(dims.width * 0.08),
      };
  }
}

export function TelecombinatieFotoBanner({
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

  return (
    <div
      style={{
        width: dims.width,
        height: dims.height,
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#1a1a1a",
      }}
    >
      {/* Full-bleed foto */}
      {hasImage ? (
        <img
          src={data.imageUrl!}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      ) : (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center", color: "rgba(255,255,255,0.4)" }}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              style={{ width: 80, height: 80, margin: "0 auto 16px" }}
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <span style={{ fontSize: 28, fontFamily: config.fonts.body }}>
              Upload een afbeelding
            </span>
          </div>
        </div>
      )}

      {/* Gradient overlay onderaan voor leesbaarheid tekst */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Logo gecentreerd onderaan (alleen 1:1 en 4:5) */}
      {aspectRatio !== "9:16" && config.logo && (
        <img
          src={config.logo}
          alt=""
          style={{
            position: "absolute",
            bottom: Math.round(dims.height * 0.03),
            left: "50%",
            transform: "translateX(-50%)",
            height: Math.round(dims.height * 0.06),
            objectFit: "contain",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
          }}
        />
      )}

      {/* Tekst onderaan over de foto */}
      <div
        style={{
          position: "absolute",
          bottom: layout.textBottom,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: `0 ${layout.paddingX}px`,
        }}
      >
        <h2
          style={{
            color: isPlaceholder ? "rgba(255,255,255,0.4)" : "#ffffff",
            fontFamily: config.fonts.heading,
            fontSize: layout.headerSize,
            fontWeight: 700,
            lineHeight: 1.2,
            marginBottom: 12,
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {headerText}
        </h2>
        <p
          style={{
            color: isPlaceholder ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.9)",
            fontFamily: config.fonts.body,
            fontSize: layout.subTextSize,
            fontWeight: 400,
            lineHeight: 1.4,
            textShadow: "0 1px 6px rgba(0,0,0,0.5)",
          }}
        >
          {subText}
        </p>
      </div>
    </div>
  );
}
