import type { TemplateDefinition } from "@/types/template-definition";

/**
 * Split Layout
 * Left side: photo. Right side: text content.
 * Clean, professional look for product or service posts.
 *
 * On 9:16 ratio, overrides swap to top-photo / bottom-text vertical layout.
 */
export const splitLayout: TemplateDefinition = {
  id: "starter_split_layout",
  name: "Split Layout",
  baseWidth: 1080,
  baseHeight: 1080,
  background: {
    type: "solid",
    color: "#f5f0eb",
  },
  layers: [
    // Left photo panel
    {
      id: "s3_image",
      name: "Foto",
      type: "image",
      visible: true,
      locked: false,
      opacity: 100,
      x: 0,
      y: 0,
      width: 50,
      height: 100,
      binding: "userImage",
      objectFit: "cover",
      borderRadius: 0,
      ratioOverrides: {
        "9:16": { x: 0, y: 0, width: 100, height: 45 },
      },
    },
    // Right text area background
    {
      id: "s3_textbg",
      name: "Tekstvlak",
      type: "shape",
      visible: true,
      locked: false,
      opacity: 100,
      x: 50,
      y: 0,
      width: 50,
      height: 100,
      shape: "rectangle",
      fill: "#f5f0eb",
      borderRadius: 0,
      ratioOverrides: {
        "9:16": { x: 0, y: 45, width: 100, height: 55 },
      },
    },
    // Header text
    {
      id: "s3_header",
      name: "Titel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 55,
      y: 30,
      width: 40,
      height: 18,
      binding: "headerText",
      fontType: "heading",
      fontSize: 44,
      fontWeight: 700,
      color: "#1a1a1a",
      textAlign: "left",
      lineHeight: 1.2,
      ratioOverrides: {
        "9:16": { x: 8, y: 50, width: 84, fontSize: 48, textAlign: "center" as const },
      },
    },
    // Decorative accent line
    {
      id: "s3_accent",
      name: "Accentlijn",
      type: "shape",
      visible: true,
      locked: false,
      opacity: 100,
      x: 55,
      y: 50,
      width: 10,
      height: 0.5,
      shape: "rectangle",
      fill: "#e67e22",
      borderRadius: 2,
      ratioOverrides: {
        "9:16": { x: 45, y: 66, width: 10 },
      },
    },
    // Subtext
    {
      id: "s3_subtext",
      name: "Ondertitel",
      type: "text",
      visible: true,
      locked: false,
      opacity: 100,
      x: 55,
      y: 54,
      width: 40,
      height: 14,
      binding: "subText",
      fontType: "body",
      fontSize: 22,
      fontWeight: 400,
      color: "#555555",
      textAlign: "left",
      lineHeight: 1.5,
      ratioOverrides: {
        "9:16": { x: 10, y: 70, width: 80, textAlign: "center" as const },
      },
    },
    // Logo bottom-right
    {
      id: "s3_logo",
      name: "Logo",
      type: "logo",
      visible: true,
      locked: false,
      opacity: 60,
      x: 62,
      y: 88,
      width: 26,
      height: 5,
      ratioOverrides: {
        "9:16": { x: 35, y: 92, width: 30 },
      },
    },
  ],
};
