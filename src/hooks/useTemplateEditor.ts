import { useState, useCallback, useRef, useEffect } from "react";
import type { AspectRatio } from "@/types/template-types";
import type {
  TemplateDefinition,
  TemplateLayer,
  TemplateBackground,
} from "@/types/template-definition";
import { createEmptyDefinition } from "@/types/template-definition";

interface HistoryEntry {
  definition: TemplateDefinition;
}

export function useTemplateEditor(initial?: TemplateDefinition) {
  const [definition, setDefinition] = useState<TemplateDefinition>(
    initial || createEmptyDefinition()
  );
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");

  // Undo/Redo history
  const historyRef = useRef<HistoryEntry[]>([{ definition: initial || createEmptyDefinition() }]);
  const historyIndexRef = useRef(0);

  // Sync when initial definition loads asynchronously
  const initializedRef = useRef(false);
  useEffect(() => {
    if (initial && !initializedRef.current) {
      initializedRef.current = true;
      setDefinition(initial);
      historyRef.current = [{ definition: initial }];
      historyIndexRef.current = 0;
    }
  }, [initial]);

  const pushHistory = useCallback((newDef: TemplateDefinition) => {
    const history = historyRef.current;
    const index = historyIndexRef.current;

    // Remove future history if we're not at the end
    historyRef.current = history.slice(0, index + 1);
    historyRef.current.push({ definition: newDef });
    historyIndexRef.current = historyRef.current.length - 1;

    // Keep max 50 entries
    if (historyRef.current.length > 50) {
      historyRef.current = historyRef.current.slice(-50);
      historyIndexRef.current = historyRef.current.length - 1;
    }
  }, []);

  const updateDefinition = useCallback(
    (updater: (prev: TemplateDefinition) => TemplateDefinition) => {
      setDefinition((prev) => {
        const next = updater(prev);
        pushHistory(next);
        return next;
      });
    },
    [pushHistory]
  );

  // ─── Undo / Redo ──────────────────────────────────────────

  const undo = useCallback(() => {
    if (historyIndexRef.current > 0) {
      historyIndexRef.current--;
      setDefinition(historyRef.current[historyIndexRef.current].definition);
    }
  }, []);

  const redo = useCallback(() => {
    if (historyIndexRef.current < historyRef.current.length - 1) {
      historyIndexRef.current++;
      setDefinition(historyRef.current[historyIndexRef.current].definition);
    }
  }, []);

  const canUndo = historyIndexRef.current > 0;
  const canRedo = historyIndexRef.current < historyRef.current.length - 1;

  // ─── Layer Operations ──────────────────────────────────────

  const addLayer = useCallback(
    (layer: TemplateLayer) => {
      updateDefinition((prev) => ({
        ...prev,
        layers: [...prev.layers, layer],
      }));
      setSelectedLayerId(layer.id);
    },
    [updateDefinition]
  );

  const removeLayer = useCallback(
    (layerId: string) => {
      updateDefinition((prev) => ({
        ...prev,
        layers: prev.layers.filter((l) => l.id !== layerId),
      }));
      if (selectedLayerId === layerId) {
        setSelectedLayerId(null);
      }
    },
    [updateDefinition, selectedLayerId]
  );

  const updateLayer = useCallback(
    (layerId: string, updates: Partial<TemplateLayer>) => {
      updateDefinition((prev) => ({
        ...prev,
        layers: prev.layers.map((l) =>
          l.id === layerId ? { ...l, ...updates } : l
        ),
      }));
    },
    [updateDefinition]
  );

  const reorderLayers = useCallback(
    (fromIndex: number, toIndex: number) => {
      updateDefinition((prev) => {
        const layers = [...prev.layers];
        const [moved] = layers.splice(fromIndex, 1);
        layers.splice(toIndex, 0, moved);
        return { ...prev, layers };
      });
    },
    [updateDefinition]
  );

  const duplicateLayer = useCallback(
    (layerId: string) => {
      const layer = definition.layers.find((l) => l.id === layerId);
      if (!layer) return;

      const clone = {
        ...JSON.parse(JSON.stringify(layer)),
        id: `layer_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name: `${layer.name} (kopie)`,
        x: layer.x + 2,
        y: layer.y + 2,
      };

      addLayer(clone);
    },
    [definition.layers, addLayer]
  );

  // ─── Move & Resize ─────────────────────────────────────────

  const moveLayer = useCallback(
    (layerId: string, xPct: number, yPct: number) => {
      updateLayer(layerId, { x: xPct, y: yPct });
    },
    [updateLayer]
  );

  const resizeLayer = useCallback(
    (layerId: string, xPct: number, yPct: number, widthPct: number, heightPct: number) => {
      updateLayer(layerId, { x: xPct, y: yPct, width: widthPct, height: heightPct });
    },
    [updateLayer]
  );

  // ─── Background ─────────────────────────────────────────────

  const updateBackground = useCallback(
    (background: TemplateBackground) => {
      updateDefinition((prev) => ({ ...prev, background }));
    },
    [updateDefinition]
  );

  // ─── Template Name ──────────────────────────────────────────

  const updateName = useCallback(
    (name: string) => {
      updateDefinition((prev) => ({ ...prev, name }));
    },
    [updateDefinition]
  );

  // ─── Selected Layer ─────────────────────────────────────────

  const selectedLayer = definition.layers.find((l) => l.id === selectedLayerId) || null;

  return {
    definition,
    setDefinition,
    selectedLayerId,
    setSelectedLayerId,
    selectedLayer,
    aspectRatio,
    setAspectRatio,

    // Layer operations
    addLayer,
    removeLayer,
    updateLayer,
    reorderLayers,
    duplicateLayer,
    moveLayer,
    resizeLayer,

    // Background
    updateBackground,

    // Name
    updateName,

    // History
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
