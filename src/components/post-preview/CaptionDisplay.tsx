import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy } from "lucide-react";

interface CaptionDisplayProps {
  caption: string;
  placeholder: string;
}

export function CaptionDisplay({ caption, placeholder }: CaptionDisplayProps) {
  const [copied, setCopied] = useState(false);
  const text = caption || placeholder;
  const isPlaceholder = !caption;

  const handleCopy = async () => {
    if (!caption) return;
    await navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-medium">Caption</h4>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          disabled={isPlaceholder}
          className="h-7 text-xs"
        >
          {copied ? (
            <>
              <Check className="mr-1 h-3 w-3" />
              Gekopieerd
            </>
          ) : (
            <>
              <Copy className="mr-1 h-3 w-3" />
              Kopieer
            </>
          )}
        </Button>
      </div>
      <p
        className={`text-sm leading-relaxed ${
          isPlaceholder ? "text-muted-foreground/40" : "text-foreground"
        }`}
      >
        {text}
      </p>
    </div>
  );
}
