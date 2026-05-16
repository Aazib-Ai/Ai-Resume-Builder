"use client";

import { useResume } from "@/context/resume-context";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Target, Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import type { TailoredResult } from "@/types/resume";

export function JobMatcher() {
  const { generatedResume, jobDescription, setJobDescription, setGeneratedResume } = useResume();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TailoredResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMatch = async () => {
    if (!generatedResume || !jobDescription.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tailor-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData: generatedResume, jobDescription }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
      if (data.resume) setGeneratedResume(data.resume);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to tailor resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Target className="w-5 h-5 text-blue-400" />
        <h3 className="font-semibold">Job Description Matching</h3>
      </div>

      <Textarea
        placeholder="Paste the full job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="min-h-[140px] resize-none text-sm"
      />

      <Button
        onClick={handleMatch}
        disabled={loading || !jobDescription.trim() || !generatedResume}
        className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:opacity-90"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Target className="w-4 h-4 mr-2" />}
        {loading ? "Tailoring..." : "Match & Tailor Resume"}
      </Button>

      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>
      )}

      {result && (
        <div className="space-y-3 animate-fade-in">
          {/* Match Score */}
          <div className="flex items-center justify-center p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400">{result.matchScore || 0}%</div>
              <div className="text-xs text-muted-foreground mt-1">Match Score</div>
            </div>
          </div>

          {/* Matched Skills */}
          {result.matchedSkills?.length > 0 && (
            <div>
              <div className="flex items-center gap-1 text-sm font-medium mb-2 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Matched Skills
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.matchedSkills.map((s) => (
                  <Badge key={s} className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs">{s}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Missing Skills */}
          {result.missingSkills?.length > 0 && (
            <div>
              <div className="flex items-center gap-1 text-sm font-medium mb-2 text-amber-400">
                <XCircle className="w-3.5 h-3.5" /> Missing Skills
              </div>
              <div className="flex flex-wrap gap-1.5">
                {result.missingSkills.map((s) => (
                  <Badge key={s} variant="outline" className="text-amber-400 border-amber-500/20 text-xs">{s}</Badge>
                ))}
              </div>
            </div>
          )}

          {/* Suggestions */}
          {result.suggestions?.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-sm font-medium">Suggestions</div>
              {result.suggestions.map((s, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <ArrowRight className="w-3 h-3 mt-0.5 shrink-0 text-primary" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
