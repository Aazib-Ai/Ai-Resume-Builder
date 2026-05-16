"use client";

import { useResume } from "@/context/resume-context";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Loader2, Lightbulb } from "lucide-react";
import { useState } from "react";
import type { ATSScore } from "@/types/resume";

const categoryLabels: Record<string, { label: string; color: string }> = {
  formatting: { label: "Formatting", color: "bg-violet-500" },
  keywords: { label: "Keywords", color: "bg-blue-500" },
  structure: { label: "Structure", color: "bg-emerald-500" },
  impact: { label: "Impact", color: "bg-amber-500" },
};

export function ATSScorer() {
  const { generatedResume } = useResume();
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState<ATSScore | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!generatedResume) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ats-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData: generatedResume }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setScore(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <BarChart3 className="w-5 h-5 text-emerald-400" />
        <h3 className="font-semibold">ATS Score Analysis</h3>
      </div>

      <Button
        onClick={handleAnalyze}
        disabled={loading || !generatedResume}
        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:opacity-90"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <BarChart3 className="w-4 h-4 mr-2" />}
        {loading ? "Analyzing..." : "Analyze ATS Score"}
      </Button>

      {error && <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>}

      {score && (
        <div className="space-y-4 animate-fade-in">
          {/* Overall Score */}
          <div className="flex items-center justify-center p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
            <div className="text-center">
              <div className={`text-5xl font-bold ${(score.overall || 0) >= 70 ? "text-emerald-400" : (score.overall || 0) >= 50 ? "text-amber-400" : "text-red-400"}`}>
                {score.overall || 0}
              </div>
              <div className="text-xs text-muted-foreground mt-1">ATS Score / 100</div>
            </div>
          </div>

          {/* Category Breakdown */}
          {score.categories && Object.entries(score.categories).map(([key, cat]) => {
            const meta = categoryLabels[key] || { label: key, color: "bg-gray-500" };
            return (
              <div key={key} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{meta.label}</span>
                  <span className="text-muted-foreground">{cat.score}/25</span>
                </div>
                <Progress value={(cat.score / 25) * 100} className="h-2" />
                {cat.suggestions?.length > 0 && (
                  <div className="space-y-1 mt-1">
                    {cat.suggestions.map((s, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <Lightbulb className="w-3 h-3 mt-0.5 shrink-0 text-amber-400" />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
