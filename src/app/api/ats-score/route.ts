import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { ATS_SCORE_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resumeData } = await req.json();
    if (!resumeData) {
      return NextResponse.json({ error: "Resume data is required" }, { status: 400 });
    }

    const userPrompt = `Please analyze this resume for ATS compatibility:\n\n${JSON.stringify(resumeData, null, 2)}\n\nReturn the analysis as a JSON object with overall score and category breakdowns.`;

    const response = await generateWithLLM(ATS_SCORE_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (error) {
    console.error("ATS score error:", error);
    return NextResponse.json(
      { error: "Failed to analyze ATS score. Please try again." },
      { status: 500 }
    );
  }
}
