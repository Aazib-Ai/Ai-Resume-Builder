import OpenAI from "openai";

function getOpenRouterClient() {
  const apiKey = process.env.OPENROUTER_API_KEY || "sk-placeholder";
  return new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: apiKey,
    defaultHeaders: {
      "HTTP-Referer": "https://resuma-ai.vercel.app",
      "X-OpenRouter-Title": "ResumaAI",
    },
  });
}

export async function generateWithLLM(
  systemPrompt: string,
  userPrompt: string,
  jsonMode: boolean = false,
  maxTokens: number = 4000
): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || apiKey === "sk-placeholder") {
    throw new Error("OPENROUTER_API_KEY is not configured in .env.local");
  }

  const model = process.env.OPENROUTER_MODEL || "nvidia/nemotron-3-super-120b-a12b:free";
  const openrouter = getOpenRouterClient();

  try {
    const response: any = await openrouter.chat.completions.create({
      model: model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      ...(jsonMode && {
        response_format: { type: "json_object" },
      }),
      temperature: 0.7,
      max_tokens: maxTokens,
    });

    if (response.error) {
      throw new Error(response.error.message || "OpenRouter model error");
    }

    const content = response.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error("No response content received from LLM model");
    }
    return content;
  } catch (error: any) {
    console.error("OpenRouter API error:", error?.message || error);
    throw new Error(error?.message || "Failed to generate content. Please try again.");
  }
}

export function extractJSON(text: string): string {
  // Try to extract JSON from markdown code blocks or raw text
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) return jsonMatch[1].trim();

  // Try to find raw JSON object/array
  const objectMatch = text.match(/\{[\s\S]*\}/);
  if (objectMatch) return objectMatch[0];

  const arrayMatch = text.match(/\[[\s\S]*\]/);
  if (arrayMatch) return arrayMatch[0];

  return text;
}
