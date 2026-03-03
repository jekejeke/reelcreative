import type { ComponentType } from "react";

export type AspectRatio = "1:1" | "4:5" | "9:16";

export interface AspectRatioConfig {
  width: number;
  height: number;
  label: string;
  description: string;
}

export const ASPECT_RATIOS: Record<AspectRatio, AspectRatioConfig> = {
  "1:1": { width: 1080, height: 1080, label: "1:1", description: "Feed post" },
  "4:5": { width: 1080, height: 1350, label: "4:5", description: "Feed post" },
  "9:16": { width: 1080, height: 1920, label: "9:16", description: "Story / Reel" },
};

export const ALL_RATIOS: AspectRatio[] = ["1:1", "4:5", "9:16"];

export interface BannerData {
  headerText: string;
  subText: string;
  imageUrl: string | null;
  caption: string;
}

export const EMPTY_BANNER_DATA: BannerData = {
  headerText: "",
  subText: "",
  imageUrl: null,
  caption: "",
};

export interface TemplateConfig {
  tenantSlug: string;
  tenantName: string;
  logo: string;
  backgroundImage?: string;
  profileImage: string;
  profileUsername: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  placeholders: {
    headerText: string;
    subText: string;
    caption: string;
  };
}

export interface BannerTemplateProps {
  config: TemplateConfig;
  data: BannerData;
  aspectRatio: AspectRatio;
}

export interface TemplateVariant {
  id: string;
  name: string;
  component: ComponentType<BannerTemplateProps>;
}

export interface TemplateRegistryEntry {
  config: TemplateConfig;
  templates: TemplateVariant[];
  defaultTemplateId: string;
}
