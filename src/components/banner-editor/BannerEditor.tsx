import { useState } from "react";
import { PromptInput } from "./PromptInput";
import { BannerForm } from "./BannerForm";
import { BannerPreviewPanel } from "./BannerPreviewPanel";
import { CaptionDisplay } from "@/components/post-preview/CaptionDisplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useBannerState } from "@/hooks/useBannerState";
import { useGenerateContent } from "@/hooks/useGenerateContent";
import type { TemplateRegistryEntry } from "@/types/template-types";

interface BannerEditorProps {
  templateEntry: TemplateRegistryEntry;
}

export function BannerEditor({ templateEntry }: BannerEditorProps) {
  const { config, templates, defaultTemplateId } = templateEntry;
  const [selectedTemplateId, setSelectedTemplateId] = useState(defaultTemplateId);
  const {
    data,
    updateField,
    handleImageUpload,
    clearImage,
    setGeneratedContent,
  } = useBannerState();
  const { generate, isLoading, error } = useGenerateContent();

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId) ?? templates[0];

  const handleGenerate = async (prompt: string) => {
    const result = await generate(prompt, config.tenantSlug);
    if (result) {
      setGeneratedContent(result);
    }
  };

  return (
    <div className="space-y-6">
      {/* Prompt input - centered search bar */}
      <div className="py-2">
        <PromptInput onGenerate={handleGenerate} isLoading={isLoading} />
        {error && (
          <p className="text-sm text-destructive mt-2 text-center">{error}</p>
        )}
      </div>

      {/* Main content: previews left, form right */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Left panel: previews */}
        <div>
          <BannerPreviewPanel
            templateEntry={templateEntry}
            data={data}
            selectedTemplate={selectedTemplate}
          />
        </div>

        {/* Right panel: form */}
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              {/* Template selector */}
              {templates.length > 1 && (
                <div className="mb-5">
                  <Label htmlFor="template-select">Template</Label>
                  <Select
                    value={selectedTemplateId}
                    onValueChange={setSelectedTemplateId}
                  >
                    <SelectTrigger id="template-select" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((t) => (
                        <SelectItem key={t.id} value={t.id}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <h3 className="text-sm font-medium text-muted-foreground mb-4">
                Content aanpassen
              </h3>
              <BannerForm
                data={data}
                config={config}
                onUpdateField={updateField}
                onImageUpload={handleImageUpload}
                onImageClear={clearImage}
              />
            </CardContent>
          </Card>

          <CaptionDisplay
            caption={data.caption}
            placeholder={config.placeholders.caption}
          />
        </div>
      </div>
    </div>
  );
}
