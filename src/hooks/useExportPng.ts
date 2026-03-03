import { useCallback, useState } from "react";
import { exportToPng } from "@/lib/export";
import type { AspectRatio } from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";

export function useExportPng() {
  const [isExporting, setIsExporting] = useState(false);

  const exportSingle = useCallback(
    async (
      element: HTMLElement | null,
      tenantSlug: string,
      aspectRatio: AspectRatio
    ) => {
      if (!element) return;
      setIsExporting(true);
      try {
        const dims = ASPECT_RATIOS[aspectRatio];
        const timestamp = Date.now();
        const filename = `${tenantSlug}-${aspectRatio.replace(":", "x")}-${timestamp}.png`;
        await exportToPng(element, filename, dims.width, dims.height);
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  const exportAll = useCallback(
    async (
      elements: Map<AspectRatio, HTMLElement | null>,
      tenantSlug: string
    ) => {
      setIsExporting(true);
      try {
        const timestamp = Date.now();
        for (const [ratio, element] of elements) {
          if (!element) continue;
          const dims = ASPECT_RATIOS[ratio];
          const filename = `${tenantSlug}-${ratio.replace(":", "x")}-${timestamp}.png`;
          await exportToPng(element, filename, dims.width, dims.height);
          // Small delay between exports to avoid browser issues
          await new Promise((r) => setTimeout(r, 300));
        }
      } finally {
        setIsExporting(false);
      }
    },
    []
  );

  return { exportSingle, exportAll, isExporting };
}
