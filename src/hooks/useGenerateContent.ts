import { useState } from "react";
import { generateContent } from "@/lib/api";

interface GenerateResult {
  headerText: string;
  subText: string;
  caption: string;
}

export function useGenerateContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (
    prompt: string,
    tenantSlug: string
  ): Promise<GenerateResult | null> => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await generateContent(prompt, tenantSlug);
      return result;
    } catch (err: any) {
      setError(err.message || "Er ging iets mis");
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return { generate, isLoading, error };
}
