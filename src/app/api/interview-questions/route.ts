import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { INTERVIEW_PREP_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resumeData, jobDescription } = await req.json();
    if (!resumeData) {
      return NextResponse.json({ error: "Resume data is required" }, { status: 400 });
    }

    const userPrompt = `RESUME DATA:\n${JSON.stringify(resumeData, null, 2)}\n\n${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}\n\n` : ""}Please generate 12 interview questions with suggested answers. Return as a JSON array.`;

    const response = await generateWithLLM(INTERVIEW_PREP_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const result = JSON.parse(jsonStr);

    return NextResponse.json({ questions: Array.isArray(result) ? result : result.questions || [] });
  } catch (error) {
    console.error("Interview questions error:", error);
    return NextResponse.json(
      { error: "Failed to generate interview questions. Please try again." },
      { status: 500 }
    );
  }
}
