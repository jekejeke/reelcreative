import { forwardRef } from "react";
import type {
  AspectRatio,
  BannerData,
  TemplateRegistryEntry,
  TemplateVariant,
} from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";

interface BannerPreviewProps {
  templateEntry: TemplateRegistryEntry;
  data: BannerData;
  aspectRatio: AspectRatio;
  selectedTemplate: TemplateVariant;
  previewScale?: number;
}

export const BannerPreview = forwardRef<HTMLDivElement, BannerPreviewProps>(
  ({ templateEntry, data, aspectRatio, selectedTemplate, previewScale = 0.28 }, ref) => {
    const dims = ASPECT_RATIOS[aspectRatio];
    const TemplateComponent = selectedTemplate.component;

    return (
      <div
        style={{
          width: dims.width * previewScale,
          height: dims.height * previewScale,
          overflow: "hidden",
        }}
        className="rounded-sm"
      >
        <div
          ref={ref}
          style={{
            width: dims.width,
            height: dims.height,
            transform: `scale(${previewScale})`,
            transformOrigin: "top left",
          }}
        >
          <TemplateComponent
            config={templateEntry.config}
            data={data}
            aspectRatio={aspectRatio}
          />
        </div>
      </div>
    );
  }
);

BannerPreview.displayName = "BannerPreview";
