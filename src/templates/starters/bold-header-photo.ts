import type { TemplateDefinition } from "@/types/template-definition";

/**
 * Bold Header + Photo
 * Large centered photo with bold title and subtitle overlay below.
 * Similar to the existing "Paars" template style.
 */
export const boldHeaderPhoto: TemplateDefinition = {
  id: "starter_bold_header_photo",
  name: "Bold Header + Foto",
  baseWidth: 1080,
  baseHeight: 1080,
  background: {
    type: "solid",
    color: "#1a1a2e",
  },
  layers: [
    // Image area (centered, with padding)
    {
      id: "s1_image",
      name: "Foto",
      type: "image",
      visible: true,
      locked: false,
      opacity: 100,
      x: 10,
      y: 6,
      width: 80,
      height: 52,
      binding: "userImage",
      objectFit: "contain",
      borderRadius: 0,
    },
    // Gradient overlay on text area
    {
      id: "s1_gradient",
      name: "Gradient",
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
      gradientStops: ["rgba(26,26,46,1) 0%", "rgba(26,26,46,0) 100%"],
    },
    // Header text
    {
      id: "s1_header",
      name: "Titel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 8,
      y: 60,
      width: 84,
      height: 16,
      binding: "headerText",
      fontType: "heading",
      fontSize: 56,
      fontWeight: 700,
      color: "#ffffff",
      textAlign: "center",
      lineHeight: 1.15,
    },
    // Subtext
    {
      id: "s1_subtext",
      name: "Ondertitel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 12,
      y: 78,
      width: 76,
      height: 10,
      binding: "subText",
      fontType: "body",
      fontSize: 28,
      fontWeight: 400,
      color: "#cccccc",
      textAlign: "center",
      lineHeight: 1.4,
    },
    // Logo
    {
      id: "s1_logo",
      name: "Logo",
      type: "logo",
      visible: true,
      locked: false,
      opacity: 80,
      x: 35,
      y: 91,
      width: 30,
      height: 5,
    },
  ],
};
