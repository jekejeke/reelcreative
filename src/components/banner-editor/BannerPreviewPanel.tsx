import { useRef, useCallback } from "react";
import { BannerPreview } from "./BannerPreview";
import { ExportButton } from "./ExportButton";
import { InstagramFeedPreview } from "@/components/post-preview/InstagramFeedPreview";
import { InstagramReelPreview } from "@/components/post-preview/InstagramReelPreview";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { useExportPng } from "@/hooks/useExportPng";
import type {
  AspectRatio,
  BannerData,
  TemplateRegistryEntry,
  TemplateVariant,
} from "@/types/template-types";
import { ALL_RATIOS, ASPECT_RATIOS } from "@/types/template-types";

interface BannerPreviewPanelProps {
  templateEntry: TemplateRegistryEntry;
  data: BannerData;
  selectedTemplate: TemplateVariant;
}

export function BannerPreviewPanel({
  templateEntry,
  data,
  selectedTemplate,
}: BannerPreviewPanelProps) {
  const canvasRefs = useRef<Map<AspectRatio, HTMLDivElement | null>>(new Map());
  const { exportSingle, exportAll, isExporting } = useExportPng();

  const setCanvasRef = useCallback(
    (ratio: AspectRatio) => (el: HTMLDivElement | null) => {
      canvasRefs.current.set(ratio, el);
    },
    []
  );

  const handleExportSingle = (ratio: AspectRatio) => {
    const el = canvasRefs.current.get(ratio);
    exportSingle(el, templateEntry.config.tenantSlug, ratio);
  };

  const handleExportAll = () => {
    exportAll(canvasRefs.current, templateEntry.config.tenantSlug);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-muted-foreground">Preview</h3>
        <Button
          variant="default"
          size="sm"
          onClick={handleExportAll}
          disabled={isExporting}
        >
          {isExporting ? (
            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
          ) : (
            <Download className="mr-1.5 h-3.5 w-3.5" />
          )}
          Exporteer alles
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        {ALL_RATIOS.map((ratio) => {
          const dims = ASPECT_RATIOS[ratio];
          const isReel = ratio === "9:16";

          const preview = (
            <BannerPreview
              ref={setCanvasRef(ratio)}
              templateEntry={templateEntry}
              data={data}
              aspectRatio={ratio}
              selectedTemplate={selectedTemplate}
            />
          );

          const previewWidth = dims.width * 0.28;

          return (
            <div key={ratio} className="flex-shrink-0" style={{ width: previewWidth }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-muted-foreground">
                  {dims.label} — {dims.description}
                </span>
                <ExportButton
                  onClick={() => handleExportSingle(ratio)}
                  isExporting={isExporting}
                />
              </div>

              {isReel ? (
                <InstagramReelPreview
                  config={templateEntry.config}
                  data={data}
                >
                  {preview}
                </InstagramReelPreview>
              ) : (
                <InstagramFeedPreview
                  config={templateEntry.config}
                  data={data}
                >
                  {preview}
                </InstagramFeedPreview>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
