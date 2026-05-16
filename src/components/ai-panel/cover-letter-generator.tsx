"use client";

import { useResume } from "@/context/resume-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Loader2, Copy, Check } from "lucide-react";
import { useState } from "react";

export function CoverLetterGenerator() {
  const { generatedResume, jobDescription } = useResume();
  const [loading, setLoading] = useState(false);
  const [coverLetter, setCoverLetter] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!generatedResume) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: generatedResume,
          jobDescription: jobDescription || undefined,
          tone: "professional",
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setCoverLetter(data.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (coverLetter) {
      navigator.clipboard.writeText(coverLetter);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Mail className="w-5 h-5 text-pink-400" />
        <h3 className="font-semibold">Cover Letter Generator</h3>
      </div>

      <p className="text-xs text-muted-foreground">
        {jobDescription
          ? "✓ Job description provided — cover letter will be tailored to it."
          : "Tip: Add a job description in the Job Matcher tab for a more targeted cover letter."}
      </p>

      <Button
        onClick={handleGenerate}
        disabled={loading || !generatedResume}
        className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:opacity-90"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
        {loading ? "Writing..." : "Generate Cover Letter"}
      </Button>

      {error && <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>}

      {coverLetter && (
        <div className="animate-fade-in space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Your Cover Letter</span>
            <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5 text-xs h-7">
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
          <Card className="p-5 bg-white text-gray-800 text-sm leading-relaxed whitespace-pre-wrap max-h-[400px] overflow-y-auto">
            {coverLetter}
          </Card>
        </div>
      )}
    </div>
  );
}
