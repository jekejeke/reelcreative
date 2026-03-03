import { useParams, useNavigate } from "react-router-dom";
import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";
import { EMPTY_BANNER_DATA, type TemplateConfig } from "@/types/template-types";
import type { TemplateDefinition } from "@/types/template-definition";
import {
  createDefaultTextLayer,
  createDefaultImageLayer,
  createDefaultShapeLayer,
  createDefaultLogoLayer,
} from "@/types/template-definition";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { AppLayout } from "@/components/layout/AppLayout";
import { EditorToolbar } from "@/components/template-editor/EditorToolbar";
import { EditorCanvas } from "@/components/template-editor/EditorCanvas";
import { LayersPanel } from "@/components/template-editor/LayersPanel";
import { PropertiesPanel } from "@/components/template-editor/PropertiesPanel";
import { getTemplate } from "@/templates/registry";

export default function TemplateEditorPage() {
  const { tenantSlug, templateId } = useParams<{ tenantSlug: string; templateId?: string }>();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);

  // Get tenant config from static registry (fallback while DB integration is pending)
  const registryEntry = tenantSlug ? getTemplate(tenantSlug) : undefined;
  const config: TemplateConfig | null = registryEntry?.config || null;

  // Load existing template definition if editing
  const [initialDef, setInitialDef] = useState<TemplateDefinition | undefined>();
  const [isLoading, setIsLoading] = useState(!!templateId);

  useEffect(() => {
    if (templateId && templateId !== "new") {
      fetch(`/api/templates/${templateId}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.definition) {
            setInitialDef(data.definition as TemplateDefinition);
          }
        })
        .catch((err) => {
          console.error("Failed to load template:", err);
          toast.error("Kon template niet laden");
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, [templateId]);

  const editor = useTemplateEditor(initialDef);

  // Sample data for preview
  const sampleData = {
    ...EMPTY_BANNER_DATA,
    headerText: "Voorbeeld Titel",
    subText: "Dit is een ondertitel voor de preview",
  };

  // Extract brand colors for the color picker
  const brandColors = config
    ? [
        config.colors.primary,
        config.colors.secondary,
        config.colors.background,
        config.colors.textPrimary,
        config.colors.accent,
      ].filter((c, i, arr) => arr.indexOf(c) === i) // deduplicate
    : [];

  // Add layer handlers
  const handleAddText = useCallback(() => {
    editor.addLayer(createDefaultTextLayer());
  }, [editor]);

  const handleAddImage = useCallback(() => {
    editor.addLayer(createDefaultImageLayer());
  }, [editor]);

  const handleAddShape = useCallback(() => {
    editor.addLayer(createDefaultShapeLayer());
  }, [editor]);

  const handleAddLogo = useCallback(() => {
    editor.addLayer(createDefaultLogoLayer());
  }, [editor]);

  // Toggle handlers
  const handleToggleVisibility = useCallback(
    (id: string) => {
      const layer = editor.definition.layers.find((l) => l.id === id);
      if (layer) editor.updateLayer(id, { visible: !layer.visible });
    },
    [editor]
  );

  const handleToggleLock = useCallback(
    (id: string) => {
      const layer = editor.definition.layers.find((l) => l.id === id);
      if (layer) editor.updateLayer(id, { locked: !layer.locked });
    },
    [editor]
  );

  // Save handler
  const handleSave = useCallback(async () => {
    if (!tenantSlug || !config) return;

    setIsSaving(true);
    try {
      const isNew = !templateId || templateId === "new";
      const url = isNew ? "/api/templates" : `/api/templates/${templateId}`;
      const method = isNew ? "POST" : "PUT";

      // Get tenant ID from API
      const tenantRes = await fetch(`/api/tenants/${tenantSlug}`);
      const tenant = await tenantRes.json();

      const body = isNew
        ? {
            tenantId: tenant.id,
            name: editor.definition.name,
            definition: editor.definition,
          }
        : {
            name: editor.definition.name,
            definition: editor.definition,
          };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error("Save failed");

      const saved = await res.json();
      toast.success("Template opgeslagen!");

      // Navigate to the saved template's edit URL if it was new
      if (isNew && saved.id) {
        navigate(`/${tenantSlug}/templates/${saved.id}/edit`, { replace: true });
      }
    } catch (err) {
      console.error("Save error:", err);
      toast.error("Kon template niet opslaan");
    } finally {
      setIsSaving(false);
    }
  }, [tenantSlug, templateId, config, editor.definition, navigate]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) {
          editor.redo();
        } else {
          editor.undo();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        // Only delete if not typing in an input
        if ((e.target as HTMLElement).tagName === "INPUT" || (e.target as HTMLElement).tagName === "TEXTAREA") return;
        if (editor.selectedLayerId) {
          editor.removeLayer(editor.selectedLayerId);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editor, handleSave]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background text-foreground">
        <p>Template laden...</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="flex items-center justify-center h-screen bg-background text-foreground">
        <p>Tenant niet gevonden</p>
      </div>
    );
  }

  return (
    <AppLayout config={config} fullScreen>
      {/* Editor toolbar */}
      <div className="flex items-center px-2 border-b border-border shrink-0">
        <EditorToolbar
          templateName={editor.definition.name}
          onNameChange={editor.updateName}
          aspectRatio={editor.aspectRatio}
          onAspectRatioChange={editor.setAspectRatio}
          onAddText={handleAddText}
          onAddImage={handleAddImage}
          onAddShape={handleAddShape}
          onAddLogo={handleAddLogo}
          onUndo={editor.undo}
          onRedo={editor.redo}
          canUndo={editor.canUndo}
          canRedo={editor.canRedo}
          onSave={handleSave}
          isSaving={isSaving}
        />
      </div>

      {/* Main content: 3 panels */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Layers panel */}
        <div className="w-56 border-r border-border p-2 overflow-y-auto bg-card">
          <LayersPanel
            layers={editor.definition.layers}
            selectedLayerId={editor.selectedLayerId}
            onSelectLayer={editor.setSelectedLayerId}
            onToggleVisibility={handleToggleVisibility}
            onToggleLock={handleToggleLock}
            onDeleteLayer={editor.removeLayer}
            onDuplicateLayer={editor.duplicateLayer}
            onReorderLayers={editor.reorderLayers}
          />
        </div>

        {/* Center: Canvas */}
        <div className="flex-1 flex items-center justify-center overflow-auto bg-white p-4">
          <EditorCanvas
            definition={editor.definition}
            config={config}
            data={sampleData}
            aspectRatio={editor.aspectRatio}
            selectedLayerId={editor.selectedLayerId}
            onSelectLayer={editor.setSelectedLayerId}
            onMoveLayer={editor.moveLayer}
            onResizeLayer={editor.resizeLayer}
          />
        </div>

        {/* Right: Properties panel */}
        <div className="w-64 border-l border-border p-3 overflow-y-auto bg-card">
          <PropertiesPanel
            layer={editor.selectedLayer}
            background={editor.definition.background}
            onUpdateLayer={editor.updateLayer}
            onUpdateBackground={editor.updateBackground}
            brandColors={brandColors}
          />
        </div>
      </div>
    </AppLayout>
  );
}
