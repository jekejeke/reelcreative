import type { TemplateLayer, TextLayer, ImageLayer, ShapeLayer, TemplateBackground } from "@/types/template-definition";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

interface PropertiesPanelProps {
  layer: TemplateLayer | null;
  background: TemplateBackground;
  onUpdateLayer: (id: string, updates: Partial<TemplateLayer>) => void;
  onUpdateBackground: (bg: TemplateBackground) => void;
  brandColors: string[];
}

export function PropertiesPanel({
  layer,
  background,
  onUpdateLayer,
  onUpdateBackground,
  brandColors,
}: PropertiesPanelProps) {
  if (!layer) {
    return (
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-medium">Achtergrond</h3>
        <BackgroundEditor
          background={background}
          onChange={onUpdateBackground}
          brandColors={brandColors}
        />
        <div className="text-xs text-muted-foreground text-center py-4">
          Selecteer een layer om de eigenschappen te bewerken.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 overflow-y-auto">
      {/* Layer name */}
      <div>
        <Label className="text-xs">Naam</Label>
        <Input
          value={layer.name}
          onChange={(e) => onUpdateLayer(layer.id, { name: e.target.value })}
          className="h-7 text-xs"
        />
      </div>

      <Separator />

      {/* Position & Size */}
      <h4 className="text-xs font-medium text-muted-foreground">Positie & Grootte</h4>
      <div className="grid grid-cols-2 gap-2">
        <NumberField
          label="X (%)"
          value={layer.x}
          onChange={(v) => onUpdateLayer(layer.id, { x: v })}
        />
        <NumberField
          label="Y (%)"
          value={layer.y}
          onChange={(v) => onUpdateLayer(layer.id, { y: v })}
        />
        <NumberField
          label="Breedte (%)"
          value={layer.width}
          onChange={(v) => onUpdateLayer(layer.id, { width: v })}
        />
        <NumberField
          label="Hoogte (%)"
          value={layer.height}
          onChange={(v) => onUpdateLayer(layer.id, { height: v })}
        />
      </div>

      <NumberField
        label="Transparantie (%)"
        value={layer.opacity}
        onChange={(v) => onUpdateLayer(layer.id, { opacity: v })}
        min={0}
        max={100}
      />

      <Separator />

      {/* Type-specific properties */}
      {layer.type === "text" && (
        <TextProperties
          layer={layer}
          onUpdate={(updates) => onUpdateLayer(layer.id, updates)}
          brandColors={brandColors}
        />
      )}
      {layer.type === "image" && (
        <ImageProperties
          layer={layer}
          onUpdate={(updates) => onUpdateLayer(layer.id, updates)}
        />
      )}
      {layer.type === "shape" && (
        <ShapeProperties
          layer={layer}
          onUpdate={(updates) => onUpdateLayer(layer.id, updates)}
          brandColors={brandColors}
        />
      )}

      <Separator />

      {/* Background */}
      <h3 className="text-xs font-medium text-muted-foreground">Achtergrond</h3>
      <BackgroundEditor
        background={background}
        onChange={onUpdateBackground}
        brandColors={brandColors}
      />
    </div>
  );
}

// ─── Text Properties ───────────────────────────────────────

function TextProperties({
  layer,
  onUpdate,
  brandColors,
}: {
  layer: TextLayer;
  onUpdate: (updates: Partial<TextLayer>) => void;
  brandColors: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-medium text-muted-foreground">Tekst</h4>

      <div>
        <Label className="text-xs">Binding</Label>
        <Select
          value={layer.binding}
          onValueChange={(v) => onUpdate({ binding: v as TextLayer["binding"] })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="headerText">Header tekst</SelectItem>
            <SelectItem value="subText">Ondertitel</SelectItem>
            <SelectItem value="custom">Vaste tekst</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {layer.binding === "custom" && (
        <div>
          <Label className="text-xs">Tekst</Label>
          <Input
            value={layer.customText || ""}
            onChange={(e) => onUpdate({ customText: e.target.value })}
            className="h-7 text-xs"
          />
        </div>
      )}

      <div>
        <Label className="text-xs">Font type</Label>
        <Select
          value={layer.fontType}
          onValueChange={(v) => onUpdate({ fontType: v as "heading" | "body" })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="heading">Heading (brand kit)</SelectItem>
            <SelectItem value="body">Body (brand kit)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <NumberField
          label="Font grootte (px)"
          value={layer.fontSize}
          onChange={(v) => onUpdate({ fontSize: v })}
          min={8}
          max={200}
        />
        <NumberField
          label="Dikte"
          value={layer.fontWeight}
          onChange={(v) => onUpdate({ fontWeight: v })}
          min={100}
          max={900}
          step={100}
        />
      </div>

      <NumberField
        label="Regelhoogte"
        value={layer.lineHeight}
        onChange={(v) => onUpdate({ lineHeight: v })}
        min={0.5}
        max={3}
        step={0.1}
      />

      <div>
        <Label className="text-xs">Uitlijning</Label>
        <Select
          value={layer.textAlign}
          onValueChange={(v) => onUpdate({ textAlign: v as "left" | "center" | "right" })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="left">Links</SelectItem>
            <SelectItem value="center">Midden</SelectItem>
            <SelectItem value="right">Rechts</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ColorField
        label="Kleur"
        value={layer.color}
        onChange={(v) => onUpdate({ color: v })}
        brandColors={brandColors}
      />

      <div>
        <Label className="text-xs">Text shadow</Label>
        <Input
          value={layer.textShadow || ""}
          onChange={(e) => onUpdate({ textShadow: e.target.value || undefined })}
          placeholder="0 2px 8px rgba(0,0,0,0.5)"
          className="h-7 text-xs"
        />
      </div>
    </div>
  );
}

// ─── Image Properties ──────────────────────────────────────

function ImageProperties({
  layer,
  onUpdate,
}: {
  layer: ImageLayer;
  onUpdate: (updates: Partial<ImageLayer>) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-medium text-muted-foreground">Afbeelding</h4>

      <div>
        <Label className="text-xs">Binding</Label>
        <Select
          value={layer.binding}
          onValueChange={(v) => onUpdate({ binding: v as "userImage" | "static" })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="userImage">Gebruiker upload</SelectItem>
            <SelectItem value="static">Vaste afbeelding</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {layer.binding === "static" && (
        <div>
          <Label className="text-xs">Afbeelding URL</Label>
          <Input
            value={layer.staticUrl || ""}
            onChange={(e) => onUpdate({ staticUrl: e.target.value })}
            placeholder="https://..."
            className="h-7 text-xs"
          />
        </div>
      )}

      <div>
        <Label className="text-xs">Passend</Label>
        <Select
          value={layer.objectFit}
          onValueChange={(v) => onUpdate({ objectFit: v as "cover" | "contain" | "fill" })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cover">Cover (vult volledig)</SelectItem>
            <SelectItem value="contain">Contain (past binnen)</SelectItem>
            <SelectItem value="fill">Fill (uitrekken)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <NumberField
        label="Hoekradius (px)"
        value={layer.borderRadius}
        onChange={(v) => onUpdate({ borderRadius: v })}
        min={0}
        max={500}
      />
    </div>
  );
}

// ─── Shape Properties ──────────────────────────────────────

function ShapeProperties({
  layer,
  onUpdate,
  brandColors,
}: {
  layer: ShapeLayer;
  onUpdate: (updates: Partial<ShapeLayer>) => void;
  brandColors: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="text-xs font-medium text-muted-foreground">Vorm</h4>

      <div>
        <Label className="text-xs">Type</Label>
        <Select
          value={layer.shape}
          onValueChange={(v) => onUpdate({ shape: v as ShapeLayer["shape"] })}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rectangle">Rechthoek</SelectItem>
            <SelectItem value="circle">Cirkel</SelectItem>
            <SelectItem value="gradient-overlay">Gradient overlay</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {layer.shape !== "gradient-overlay" && (
        <ColorField
          label="Vulkleur"
          value={layer.fill}
          onChange={(v) => onUpdate({ fill: v })}
          brandColors={brandColors}
        />
      )}

      {layer.shape === "rectangle" && (
        <NumberField
          label="Hoekradius (px)"
          value={layer.borderRadius}
          onChange={(v) => onUpdate({ borderRadius: v })}
          min={0}
          max={500}
        />
      )}
    </div>
  );
}

// ─── Background Editor ─────────────────────────────────────

function BackgroundEditor({
  background,
  onChange,
  brandColors,
}: {
  background: TemplateBackground;
  onChange: (bg: TemplateBackground) => void;
  brandColors: string[];
}) {
  return (
    <div className="flex flex-col gap-2">
      <div>
        <Label className="text-xs">Type</Label>
        <Select
          value={background.type}
          onValueChange={(v) => {
            switch (v) {
              case "solid":
                onChange({ type: "solid", color: "#1a1a1a" });
                break;
              case "gradient":
                onChange({ type: "gradient", direction: "to bottom", stops: ["#1a1a1a", "#333333"] });
                break;
              case "image":
                onChange({ type: "image", imageUrl: "" });
                break;
            }
          }}
        >
          <SelectTrigger className="h-7 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="solid">Effen kleur</SelectItem>
            <SelectItem value="gradient">Gradient</SelectItem>
            <SelectItem value="image">Afbeelding</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {background.type === "solid" && (
        <ColorField
          label="Kleur"
          value={background.color}
          onChange={(v) => onChange({ type: "solid", color: v })}
          brandColors={brandColors}
        />
      )}

      {background.type === "image" && (
        <div>
          <Label className="text-xs">Afbeelding URL</Label>
          <Input
            value={background.imageUrl}
            onChange={(e) => onChange({ ...background, imageUrl: e.target.value })}
            placeholder="https://..."
            className="h-7 text-xs"
          />
        </div>
      )}
    </div>
  );
}

// ─── Reusable Field Components ─────────────────────────────

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="h-7 text-xs"
      />
    </div>
  );
}

function ColorField({
  label,
  value,
  onChange,
  brandColors,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  brandColors: string[];
}) {
  return (
    <div>
      <Label className="text-xs">{label}</Label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value.startsWith("#") ? value : "#000000"}
          onChange={(e) => onChange(e.target.value)}
          className="w-7 h-7 rounded border border-border cursor-pointer"
        />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 text-xs flex-1"
        />
      </div>
      {/* Brand kit colors */}
      {brandColors.length > 0 && (
        <div className="flex gap-1 mt-1">
          {brandColors.map((color) => (
            <button
              key={color}
              className="w-5 h-5 rounded border border-border cursor-pointer hover:ring-2 ring-blue-500"
              style={{ backgroundColor: color }}
              onClick={() => onChange(color)}
              title={color}
            />
          ))}
        </div>
      )}
    </div>
  );
}
