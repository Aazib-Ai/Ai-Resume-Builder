import { NextRequest, NextResponse } from "next/server";
import { generateWithLLM, extractJSON } from "@/lib/openrouter";
import { RESUME_FROM_SCRATCH_PROMPT } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const { fullName, jobDescription } = await req.json();

    if (!fullName?.trim() || !jobDescription?.trim()) {
      return NextResponse.json(
        { error: "Both name and job description are required" },
        { status: 400 }
      );
    }

    const userPrompt = `Generate a complete, professional resume for:

Name: ${fullName.trim()}
Target Role / Job Description: ${jobDescription.trim()}

Create a polished, ready-to-customize resume with realistic content tailored to this role. Return ONLY the JSON object.`;

    const response = await generateWithLLM(
      RESUME_FROM_SCRATCH_PROMPT,
      userPrompt,
      true,
      6000
    );

    const jsonStr = extractJSON(response);
    const resume = JSON.parse(jsonStr);

    // Ensure the name is set correctly
    if (resume.personalInfo) {
      resume.personalInfo.fullName = fullName.trim();
    }

    return NextResponse.json({ resume });
  } catch (error) {
    console.error("Generate from scratch error:", error);
    return NextResponse.json(
      { error: "Failed to generate resume. Please check your API key and try again." },
      { status: 500 }
    );
  }
}
