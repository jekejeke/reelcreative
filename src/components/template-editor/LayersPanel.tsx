import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  GripVertical,
  Trash2,
  Copy,
  Type,
  ImageIcon,
  Square,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { TemplateLayer } from "@/types/template-definition";

interface LayersPanelProps {
  layers: TemplateLayer[];
  selectedLayerId: string | null;
  onSelectLayer: (id: string) => void;
  onToggleVisibility: (id: string) => void;
  onToggleLock: (id: string) => void;
  onDeleteLayer: (id: string) => void;
  onDuplicateLayer: (id: string) => void;
  onReorderLayers: (fromIndex: number, toIndex: number) => void;
}

const layerIcons: Record<string, typeof Type> = {
  text: Type,
  image: ImageIcon,
  shape: Square,
  logo: Star,
};

export function LayersPanel({
  layers,
  selectedLayerId,
  onSelectLayer,
  onToggleVisibility,
  onToggleLock,
  onDeleteLayer,
  onDuplicateLayer,
  onReorderLayers,
}: LayersPanelProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  // Reverse the layers for display (top layer first in the panel)
  const reversedLayers = [...layers].reverse();
  const reversedIds = reversedLayers.map((l) => l.id);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    // Convert reversed panel indices back to actual array indices
    const fromReversed = reversedIds.indexOf(active.id as string);
    const toReversed = reversedIds.indexOf(over.id as string);
    const fromActual = layers.length - 1 - fromReversed;
    const toActual = layers.length - 1 - toReversed;

    onReorderLayers(fromActual, toActual);
  }

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-sm font-medium mb-2 px-1">Layers</h3>

      {layers.length === 0 ? (
        <div className="text-xs text-muted-foreground px-1 py-4 text-center">
          Geen layers. Voeg er een toe via de toolbar.
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={reversedIds}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-0.5">
              {reversedLayers.map((layer) => (
                <SortableLayerItem
                  key={layer.id}
                  layer={layer}
                  isSelected={layer.id === selectedLayerId}
                  onSelect={() => onSelectLayer(layer.id)}
                  onToggleVisibility={() => onToggleVisibility(layer.id)}
                  onToggleLock={() => onToggleLock(layer.id)}
                  onDelete={() => onDeleteLayer(layer.id)}
                  onDuplicate={() => onDuplicateLayer(layer.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}

// ─── Sortable Layer Item ───────────────────────────────────

function SortableLayerItem({
  layer,
  isSelected,
  onSelect,
  onToggleVisibility,
  onToggleLock,
  onDelete,
  onDuplicate,
}: {
  layer: TemplateLayer;
  isSelected: boolean;
  onSelect: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: layer.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const Icon = layerIcons[layer.type] || Square;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-1 px-1.5 py-1 rounded text-xs cursor-pointer group ${
        isSelected ? "bg-blue-500/20 border border-blue-500/40" : "hover:bg-accent/50 border border-transparent"
      } ${!layer.visible ? "opacity-40" : ""}`}
      onClick={onSelect}
    >
      {/* Drag handle */}
      <button
        className="cursor-grab text-muted-foreground hover:text-foreground"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-3 h-3" />
      </button>

      {/* Type icon */}
      <Icon className="w-3 h-3 text-muted-foreground flex-shrink-0" />

      {/* Name */}
      <span className="flex-1 truncate">{layer.name}</span>

      {/* Actions (visible on hover or selected) */}
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100">
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
          title="Dupliceer"
        >
          <Copy className="w-3 h-3" />
        </button>
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); onToggleLock(); }}
          title={layer.locked ? "Ontgrendel" : "Vergrendel"}
        >
          {layer.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
        </button>
        <button
          className="p-0.5 rounded hover:bg-accent"
          onClick={(e) => { e.stopPropagation(); onToggleVisibility(); }}
          title={layer.visible ? "Verberg" : "Toon"}
        >
          {layer.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
        </button>
        <button
          className="p-0.5 rounded hover:bg-destructive/20 text-destructive"
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          title="Verwijder"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
