import OpenAI from "openai";

const openrouter = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY || "",
  defaultHeaders: {
    "HTTP-Referer": "https://resuma-ai.vercel.app",
    "X-OpenRouter-Title": "ResumaAI",
  },
});

const MODEL = process.env.OPENROUTER_MODEL || "deepseek/deepseek-r1:free";

export async function generateWithLLM(
  systemPrompt: string,
  userPrompt: string,
  jsonMode: boolean = false,
  maxTokens: number = 4000
): Promise<string> {
  try {
    const response = await openrouter.chat.completions.create({
      model: MODEL,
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

    const content = response.choices?.[0]?.message?.content;
    if (!content) {
      throw new Error("No response from LLM");
    }
    return content;
  } catch (error) {
    console.error("OpenRouter API error:", error);
    throw new Error("Failed to generate content. Please try again.");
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
