import type { TemplateDefinition } from "@/types/template-definition";

/**
 * Full Bleed Photo
 * Full-size photo background with text overlay at the bottom.
 * Great for photo-centric posts with a dramatic look.
 */
export const fullBleedPhoto: TemplateDefinition = {
  id: "starter_full_bleed_photo",
  name: "Volledig Beeld Foto",
  baseWidth: 1080,
  baseHeight: 1080,
  background: {
    type: "solid",
    color: "#000000",
  },
  layers: [
    // Full-bleed photo
    {
      id: "s2_image",
      name: "Foto",
      type: "image",
      visible: true,
      locked: false,
      opacity: 100,
      x: 0,
      y: 0,
      width: 100,
      height: 100,
      binding: "userImage",
      objectFit: "cover",
      borderRadius: 0,
    },
    // Dark gradient at the bottom for text readability
    {
      id: "s2_gradient",
      name: "Gradient overlay",
      type: "shape",
      visible: true,
      locked: false,
      opacity: 100,
      x: 0,
      y: 40,
      width: 100,
      height: 60,
      shape: "gradient-overlay",
      fill: "rgba(0,0,0,0.6)",
      borderRadius: 0,
      gradientDirection: "to top",
      gradientStops: ["rgba(0,0,0,0.85) 0%", "rgba(0,0,0,0) 100%"],
    },
    // Header text at the bottom
    {
      id: "s2_header",
      name: "Titel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 6,
      y: 72,
      width: 88,
      height: 14,
      binding: "headerText",
      fontType: "heading",
      fontSize: 52,
      fontWeight: 700,
      color: "#ffffff",
      textAlign: "left",
      lineHeight: 1.2,
    },
    // Subtext
    {
      id: "s2_subtext",
      name: "Ondertitel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 6,
      y: 86,
      width: 70,
      height: 8,
      binding: "subText",
      fontType: "body",
      fontSize: 24,
      fontWeight: 400,
      color: "#dddddd",
      textAlign: "left",
      lineHeight: 1.4,
    },
    // Logo bottom-right
    {
      id: "s2_logo",
      name: "Logo",
      type: "logo",
      visible: true,
      locked: false,
      opacity: 70,
      x: 72,
      y: 92,
      width: 22,
      height: 4,
    },
  ],
};
