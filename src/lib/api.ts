interface GenerateResponse {
  headerText: string;
  subText: string;
  caption: string;
}

export async function generateContent(
  prompt: string,
  tenantSlug: string
): Promise<GenerateResponse> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, tenantSlug }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || "Er ging iets mis bij het genereren");
  }

  return response.json();
}
