import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "./ImageUpload";
import type { BannerData, TemplateConfig } from "@/types/template-types";

interface BannerFormProps {
  data: BannerData;
  config: TemplateConfig;
  onUpdateField: <K extends keyof BannerData>(field: K, value: BannerData[K]) => void;
  onImageUpload: (file: File) => void;
  onImageClear: () => void;
}

export function BannerForm({
  data,
  config,
  onUpdateField,
  onImageUpload,
  onImageClear,
}: BannerFormProps) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="headerText">Boventekst (header)</Label>
        <Input
          id="headerText"
          value={data.headerText}
          onChange={(e) => onUpdateField("headerText", e.target.value)}
          placeholder={config.placeholders.headerText}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label htmlFor="subText">Ondertekst</Label>
        <Input
          id="subText"
          value={data.subText}
          onChange={(e) => onUpdateField("subText", e.target.value)}
          placeholder={config.placeholders.subText}
          className="mt-1.5"
        />
      </div>

      <div>
        <Label>Afbeelding</Label>
        <div className="mt-1.5">
          <ImageUpload
            imageUrl={data.imageUrl}
            onUpload={onImageUpload}
            onClear={onImageClear}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="caption">Social media caption</Label>
        <Textarea
          id="caption"
          value={data.caption}
          onChange={(e) => onUpdateField("caption", e.target.value)}
          placeholder={config.placeholders.caption}
          rows={4}
          className="mt-1.5"
        />
      </div>
    </div>
  );
}
