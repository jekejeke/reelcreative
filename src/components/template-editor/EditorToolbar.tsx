import { Type, ImageIcon, Square, Star, Undo2, Redo2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { AspectRatio } from "@/types/template-types";
import { ALL_RATIOS } from "@/types/template-types";

interface EditorToolbarProps {
  templateName: string;
  onNameChange: (name: string) => void;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
  onAddText: () => void;
  onAddImage: () => void;
  onAddShape: () => void;
  onAddLogo: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onSave: () => void;
  isSaving: boolean;
}

export function EditorToolbar({
  templateName,
  onNameChange,
  aspectRatio,
  onAspectRatioChange,
  onAddText,
  onAddImage,
  onAddShape,
  onAddLogo,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onSave,
  isSaving,
}: EditorToolbarProps) {
  return (
    <div className="flex items-center gap-2 p-2 border-b border-border bg-card">
      {/* Template name */}
      <Input
        value={templateName}
        onChange={(e) => onNameChange(e.target.value)}
        className="h-8 text-sm w-48"
        placeholder="Template naam..."
      />

      <div className="w-px h-6 bg-border" />

      {/* Add layer buttons */}
      <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={onAddText}>
        <Type className="w-3.5 h-3.5" />
        Tekst
      </Button>
      <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={onAddImage}>
        <ImageIcon className="w-3.5 h-3.5" />
        Afbeelding
      </Button>
      <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={onAddShape}>
        <Square className="w-3.5 h-3.5" />
        Vorm
      </Button>
      <Button variant="outline" size="sm" className="h-8 gap-1.5 text-xs" onClick={onAddLogo}>
        <Star className="w-3.5 h-3.5" />
        Logo
      </Button>

      <div className="w-px h-6 bg-border" />

      {/* Undo/Redo */}
      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onUndo} disabled={!canUndo}>
        <Undo2 className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onRedo} disabled={!canRedo}>
        <Redo2 className="w-4 h-4" />
      </Button>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Aspect ratio selector */}
      <div className="flex items-center gap-1">
        <span className="text-xs text-muted-foreground mr-1">Ratio:</span>
        {ALL_RATIOS.map((ratio) => (
          <Button
            key={ratio}
            variant={aspectRatio === ratio ? "default" : "outline"}
            size="sm"
            className="h-7 text-xs px-2"
            onClick={() => onAspectRatioChange(ratio)}
          >
            {ratio}
          </Button>
        ))}
      </div>

      <div className="w-px h-6 bg-border" />

      {/* Save */}
      <Button size="sm" className="h-8 gap-1.5" onClick={onSave} disabled={isSaving}>
        <Save className="w-3.5 h-3.5" />
        {isSaving ? "Opslaan..." : "Opslaan"}
      </Button>
    </div>
  );
}
