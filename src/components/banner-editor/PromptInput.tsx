import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

interface PromptInputProps {
  onGenerate: (prompt: string) => Promise<void>;
  isLoading: boolean;
}

export function PromptInput({ onGenerate, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    await onGenerate(prompt.trim());
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (prompt.trim() && !isLoading) {
        onGenerate(prompt.trim());
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center">
      <div className="relative w-full max-w-xl">
        <input
          type="text"
          placeholder="Beschrijf het onderwerp van je post..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full h-12 pl-5 pr-12 rounded-full bg-white border border-border text-sm text-foreground placeholder:text-muted-foreground shadow-sm focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-transparent transition-shadow"
        />
        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center hover:bg-[#1a1a1a]/90 disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
        </button>
      </div>
    </form>
  );
}
