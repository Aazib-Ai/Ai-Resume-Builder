import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { RESUME_GENERATE_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { resumeData } = await req.json();
    if (!resumeData) {
      return NextResponse.json({ error: "No resume data provided" }, { status: 400 });
    }

    const userPrompt = `Here is the candidate's profile data:\n\n${JSON.stringify(resumeData, null, 2)}\n\nPlease enhance this resume with stronger action verbs, quantified achievements, and a polished professional summary. Return the improved resume data as a JSON object with the same structure.`;

    const response = await generateWithLLM(RESUME_GENERATE_PROMPT, userPrompt, true);
    const jsonStr = extractJSON(response);
    const resume = JSON.parse(jsonStr);

    return NextResponse.json({ resume });
  } catch (error) {
    console.error("Generate resume error:", error);
    return NextResponse.json(
      { error: "Failed to generate resume. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
