import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { COVER_LETTER_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resumeData, jobDescription, tone = "professional" } = await req.json();
    if (!resumeData) {
      return NextResponse.json({ error: "Resume data is required" }, { status: 400 });
    }

    const userPrompt = `RESUME DATA:\n${JSON.stringify(resumeData, null, 2)}\n\n${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}\n\n` : ""}TONE: ${tone}\n\nPlease generate a compelling cover letter. Return as JSON: { "content": "..." }`;

    const response = await generateWithLLM(COVER_LETTER_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Cover letter error:", error);
    return NextResponse.json(
      { error: "Failed to generate cover letter. Please try again." },
      { status: 500 }
    );
  }
}
