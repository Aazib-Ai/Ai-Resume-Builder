import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { RESUME_TAILOR_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resumeData, jobDescription } = await req.json();
    if (!resumeData || !jobDescription) {
      return NextResponse.json(
        { error: "Resume data and job description are required" },
        { status: 400 }
      );
    }

    const userPrompt = `RESUME DATA:\n${JSON.stringify(resumeData, null, 2)}\n\nJOB DESCRIPTION:\n${jobDescription}\n\nPlease tailor this resume to match the job description. Return the result as a JSON object.`;

    const response = await generateWithLLM(RESUME_TAILOR_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const result = JSON.parse(jsonStr);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Tailor resume error:", error);
    return NextResponse.json(
      { error: "Failed to tailor resume. Please try again." },
      { status: 500 }
    );
  }
}
