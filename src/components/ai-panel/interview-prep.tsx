"use client";

import { useResume } from "@/context/resume-context";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Loader2 } from "lucide-react";
import { useState } from "react";
import type { InterviewQuestion } from "@/types/resume";

const categoryConfig: Record<string, { label: string; color: string }> = {
  technical: { label: "Technical", color: "bg-violet-500/15 text-violet-400 border-violet-500/20" },
  behavioral: { label: "Behavioral", color: "bg-blue-500/15 text-blue-400 border-blue-500/20" },
  situational: { label: "Situational", color: "bg-amber-500/15 text-amber-400 border-amber-500/20" },
};

export function InterviewPrep() {
  const { generatedResume, jobDescription } = useResume();
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!generatedResume) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/interview-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: generatedResume,
          jobDescription: jobDescription || undefined,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setQuestions(data.questions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate");
    } finally {
      setLoading(false);
    }
  };

  const grouped = questions.reduce((acc, q) => {
    const cat = q.category || "technical";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(q);
    return acc;
  }, {} as Record<string, InterviewQuestion[]>);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <MessageSquare className="w-5 h-5 text-amber-400" />
        <h3 className="font-semibold">Interview Prep</h3>
      </div>

      <Button
        onClick={handleGenerate}
        disabled={loading || !generatedResume}
        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90"
      >
        {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MessageSquare className="w-4 h-4 mr-2" />}
        {loading ? "Generating..." : "Generate Interview Questions"}
      </Button>

      {error && <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>}

      {questions.length > 0 && (
        <div className="space-y-4 animate-fade-in">
          {Object.entries(grouped).map(([category, qs]) => {
            const config = categoryConfig[category] || categoryConfig.technical;
            return (
              <div key={category}>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={config.color}>{config.label}</Badge>
                  <span className="text-xs text-muted-foreground">{qs.length} questions</span>
                </div>
                <Accordion className="space-y-1">
                  {qs.map((q, i) => (
                    <AccordionItem key={i} value={`${category}-${i}`} className="border-border/30">
                      <AccordionTrigger className="text-sm text-left py-2 hover:no-underline">
                        {q.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-xs text-muted-foreground pt-1 pb-3 leading-relaxed">
                        <div className="p-3 rounded-lg bg-accent/30 border border-border/30">
                          <span className="text-[10px] uppercase tracking-wider text-primary font-medium">Suggested Approach</span>
                          <p className="mt-1">{q.suggestedAnswer}</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
