import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic;
function getClient() {
  if (!client) {
    client = new Anthropic();
  }
  return client;
}

interface GeneratedContent {
  headerText: string;
  subText: string;
  caption: string;
}

export async function generateContent(
  prompt: string,
  tenantSlug: string
): Promise<GeneratedContent> {
  const systemPrompt = `Je bent een social media content specialist. Genereer content voor social media posts voor het bedrijf "${tenantSlug}".

Je krijgt een onderwerp of prompt en moet de volgende 3 teksten genereren:
1. headerText: Een korte, pakkende koptekst voor IN de afbeelding (max 8 woorden)
2. subText: Een korte ondertekst voor IN de afbeelding (max 15 woorden)
3. caption: Een social media caption/beschrijving voor ONDER de post (2-4 zinnen, inclusief relevante hashtags)

Antwoord ALLEEN met valid JSON in dit exacte formaat:
{"headerText": "...", "subText": "...", "caption": "..."}

Schrijf in het Nederlands. Wees creatief, professioneel en pakkend.`;

  const message = await getClient().messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 500,
    messages: [
      {
        role: "user",
        content: `Genereer social media post content over: ${prompt}`,
      },
    ],
    system: systemPrompt,
  });

  const textContent = message.content.find((block) => block.type === "text");
  if (!textContent || textContent.type !== "text") {
    throw new Error("Geen tekst ontvangen van Claude");
  }

  // Strip markdown code fences if present (```json ... ```)
  let raw = textContent.text.trim();
  if (raw.startsWith("```")) {
    raw = raw.replace(/^```(?:json)?\s*/, "").replace(/\s*```$/, "");
  }

  const parsed = JSON.parse(raw);

  if (!parsed.headerText || !parsed.subText || !parsed.caption) {
    throw new Error("Onvolledig antwoord van Claude");
  }

  return {
    headerText: parsed.headerText,
    subText: parsed.subText,
    caption: parsed.caption,
  };
}
