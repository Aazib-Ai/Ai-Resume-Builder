import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { BULLET_ENHANCE_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { bullet } = await req.json();
    if (!bullet) {
      return NextResponse.json({ error: "Bullet text is required" }, { status: 400 });
    }

    const userPrompt = `Please enhance this resume bullet point:\n\n"${bullet}"\n\nReturn as JSON: { "enhanced": "..." }`;

    const response = await generateWithLLM(BULLET_ENHANCE_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const result = JSON.parse(jsonStr);

    return NextResponse.json({ enhanced: result.enhanced || bullet });
  } catch (error) {
    console.error("Enhance bullet error:", error);
    return NextResponse.json(
      { error: "Failed to enhance bullet point." },
      { status: 500 }
    );
  }
}
