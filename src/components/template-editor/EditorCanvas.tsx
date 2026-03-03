import { useRef, useCallback, useState, useEffect } from "react";
import { Rnd } from "react-rnd";
import type { AspectRatio, TemplateConfig, BannerData } from "@/types/template-types";
import { ASPECT_RATIOS } from "@/types/template-types";
import type { TemplateDefinition, TemplateLayer } from "@/types/template-definition";
import { DynamicBannerRenderer } from "@/templates/DynamicBannerRenderer";

interface EditorCanvasProps {
  definition: TemplateDefinition;
  config: TemplateConfig;
  data: BannerData;
  aspectRatio: AspectRatio;
  selectedLayerId: string | null;
  onSelectLayer: (id: string | null) => void;
  onMoveLayer: (id: string, x: number, y: number) => void;
  onResizeLayer: (id: string, x: number, y: number, w: number, h: number) => void;
}

const CANVAS_PADDING = 40; // px padding around the canvas

export function EditorCanvas({
  definition,
  config,
  data,
  aspectRatio,
  selectedLayerId,
  onSelectLayer,
  onMoveLayer,
  onResizeLayer,
}: EditorCanvasProps) {
  const dims = ASPECT_RATIOS[aspectRatio];
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 500, height: 600 });

  // Measure the available container space
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scale to fit within available space (both width and height constrained)
  const maxW = containerSize.width - CANVAS_PADDING * 2;
  const maxH = containerSize.height - CANVAS_PADDING * 2 - 24; // 24px for the size indicator text
  const scaleW = maxW / dims.width;
  const scaleH = maxH / dims.height;
  const scale = Math.min(scaleW, scaleH, 0.5); // Never go above 50% (540px for 1080)
  const scaledWidth = dims.width * scale;
  const scaledHeight = dims.height * scale;

  const canvasRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      // Deselect when clicking on empty canvas area
      if (e.target === canvasRef.current || (e.target as HTMLElement).dataset?.canvasBg) {
        onSelectLayer(null);
      }
    },
    [onSelectLayer]
  );

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center gap-3 w-full h-full">
      {/* Aspect ratio indicator */}
      <div className="text-xs text-muted-foreground flex-shrink-0">
        {dims.width} x {dims.height}px ({aspectRatio}) &middot; schaal {Math.round(scale * 100)}%
      </div>

      {/* Canvas wrapper */}
      <div
        ref={canvasRef}
        className="relative bg-[#111] border border-border overflow-hidden flex-shrink-0"
        style={{ width: scaledWidth, height: scaledHeight }}
        onClick={handleCanvasClick}
      >
        {/* Rendered template preview (non-interactive background) */}
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            width: dims.width,
            height: dims.height,
            pointerEvents: "none",
          }}
          data-canvas-bg="true"
        >
          <DynamicBannerRenderer
            definition={definition}
            config={config}
            data={data}
            aspectRatio={aspectRatio}
          />
        </div>

        {/* Interactive layer handles (overlay) */}
        {definition.layers.map((layer) => {
          if (!layer.visible) return null;

          const x = (layer.x / 100) * scaledWidth;
          const y = (layer.y / 100) * scaledHeight;
          const w = (layer.width / 100) * scaledWidth;
          const h = (layer.height / 100) * scaledHeight;
          const isSelected = layer.id === selectedLayerId;

          return (
            <Rnd
              key={layer.id}
              position={{ x, y }}
              size={{ width: w, height: h }}
              onDragStop={(_e, d) => {
                const xPct = (d.x / scaledWidth) * 100;
                const yPct = (d.y / scaledHeight) * 100;
                onMoveLayer(layer.id, Math.round(xPct * 10) / 10, Math.round(yPct * 10) / 10);
              }}
              onResizeStop={(_e, _dir, ref, _delta, pos) => {
                const wPct = (parseFloat(ref.style.width) / scaledWidth) * 100;
                const hPct = (parseFloat(ref.style.height) / scaledHeight) * 100;
                const xPct = (pos.x / scaledWidth) * 100;
                const yPct = (pos.y / scaledHeight) * 100;
                onResizeLayer(
                  layer.id,
                  Math.round(xPct * 10) / 10,
                  Math.round(yPct * 10) / 10,
                  Math.round(wPct * 10) / 10,
                  Math.round(hPct * 10) / 10
                );
              }}
              bounds="parent"
              disableDragging={layer.locked}
              enableResizing={!layer.locked}
              onMouseDown={(e) => {
                e.stopPropagation();
                onSelectLayer(layer.id);
              }}
              style={{
                border: isSelected
                  ? "2px solid #3b82f6"
                  : "1px solid transparent",
                cursor: layer.locked ? "default" : "move",
                zIndex: isSelected ? 999 : "auto",
                background: isSelected ? "rgba(59, 130, 246, 0.05)" : "transparent",
              }}
              resizeHandleStyles={{
                topLeft: handleStyle,
                topRight: handleStyle,
                bottomLeft: handleStyle,
                bottomRight: handleStyle,
              }}
            >
              {/* Layer type indicator on hover */}
              {isSelected && (
                <div
                  className="absolute -top-5 left-0 text-[10px] bg-blue-500 text-white px-1.5 py-0.5 rounded whitespace-nowrap"
                  style={{ pointerEvents: "none" }}
                >
                  {layer.name}
                </div>
              )}
            </Rnd>
          );
        })}
      </div>
    </div>
  );
}

const handleStyle: React.CSSProperties = {
  width: 8,
  height: 8,
  background: "#3b82f6",
  borderRadius: 2,
  border: "1px solid white",
};
