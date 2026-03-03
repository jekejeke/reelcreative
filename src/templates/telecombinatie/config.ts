import type { TemplateConfig } from "@/types/template-types";
import logoUrl from "./assets/logo_telecombinatie.png";
import backgroundUrl from "./assets/achtergrond.png";

export const telecombinatiConfig: TemplateConfig = {
  tenantSlug: "telecombinatie",
  tenantName: "Telecombinatie",
  logo: logoUrl,
  backgroundImage: backgroundUrl,
  profileImage: "",
  profileUsername: "telecombinatie_oldenzaal",
  colors: {
    primary: "#790f64",
    secondary: "#5a0b4b",
    background: "#790f64",
    textPrimary: "#ffffff",
    textSecondary: "#ffffff",
    accent: "#f59e0b",
  },
  fonts: {
    heading: "'Roboto Slab', serif",
    body: "'Roboto Slab', serif",
  },
  placeholders: {
    headerText: "Dit is een titel",
    subText: "Dit is een ondertitel",
    caption: "Schrijf hier je social media caption...",
  },
};
