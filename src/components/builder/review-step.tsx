"use client";

import { useResume } from "@/context/resume-context";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import {
  User,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Wrench,
  ArrowRight,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";

export function ReviewStep() {
  const { resumeData, setGeneratedResume, setIsLoading } = useResume();
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const p = resumeData.personalInfo;

  const hasData =
    p.fullName ||
    resumeData.education.length > 0 ||
    resumeData.experience.length > 0 ||
    resumeData.projects.length > 0;

  const handleGenerate = async () => {
    setGenerating(true);
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData }),
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setGeneratedResume(data.resume || resumeData);
      router.push("/preview");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate resume");
    } finally {
      setGenerating(false);
      setIsLoading(false);
    }
  };

  const handleSkipGenerate = () => {
    setGeneratedResume(resumeData);
    router.push("/preview");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold mb-1">Review & Generate</h2>
        <p className="text-muted-foreground text-sm">
          Review your information and generate your AI-enhanced resume.
        </p>
      </div>

      {!hasData ? (
        <Card className="p-8 text-center border-dashed">
          <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground/40 mb-4" />
          <p className="text-muted-foreground">
            Please fill in at least some information in the previous steps before generating.
          </p>
        </Card>
      ) : (
        <>
          {/* Personal Info Summary */}
          <Card className="p-5 glass">
            <div className="flex items-center gap-2 mb-3">
              <User className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm">Personal Information</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              {p.fullName && <div><span className="text-muted-foreground">Name:</span> {p.fullName}</div>}
              {p.email && <div><span className="text-muted-foreground">Email:</span> {p.email}</div>}
              {p.phone && <div><span className="text-muted-foreground">Phone:</span> {p.phone}</div>}
              {p.location && <div><span className="text-muted-foreground">Location:</span> {p.location}</div>}
            </div>
            {p.summary && (
              <p className="mt-3 text-sm text-muted-foreground italic">&quot;{p.summary}&quot;</p>
            )}
          </Card>

          {/* Education Summary */}
          {resumeData.education.length > 0 && (
            <Card className="p-5 glass">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Education ({resumeData.education.length})</h3>
              </div>
              {resumeData.education.map((edu) => (
                <div key={edu.id} className="text-sm mb-2">
                  <strong>{edu.degree} in {edu.field}</strong> — {edu.institution}
                  <br />
                  <span className="text-muted-foreground">{edu.startDate} — {edu.endDate}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</span>
                </div>
              ))}
            </Card>
          )}

          {/* Experience Summary */}
          {resumeData.experience.length > 0 && (
            <Card className="p-5 glass">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Experience ({resumeData.experience.length})</h3>
              </div>
              {resumeData.experience.map((exp) => (
                <div key={exp.id} className="text-sm mb-3">
                  <strong>{exp.title}</strong> at {exp.company}
                  <br />
                  <span className="text-muted-foreground">{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                  <ul className="mt-1 ml-4 text-muted-foreground list-disc space-y-0.5">
                    {exp.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </Card>
          )}

          {/* Projects Summary */}
          {resumeData.projects.length > 0 && (
            <Card className="p-5 glass">
              <div className="flex items-center gap-2 mb-3">
                <FolderGit2 className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Projects ({resumeData.projects.length})</h3>
              </div>
              {resumeData.projects.map((proj) => (
                <div key={proj.id} className="text-sm mb-3">
                  <strong>{proj.name}</strong>
                  {proj.description && <p className="text-muted-foreground">{proj.description}</p>}
                  <div className="flex flex-wrap gap-1 mt-1">
                    {proj.technologies.map((t) => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* Skills Summary */}
          {resumeData.skills.length > 0 && (
            <Card className="p-5 glass">
              <div className="flex items-center gap-2 mb-3">
                <Wrench className="w-4 h-4 text-primary" />
                <h3 className="font-semibold text-sm">Skills</h3>
              </div>
              {resumeData.skills.map((cat) => (
                <div key={cat.id} className="mb-2">
                  <span className="text-sm font-medium">{cat.category}:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {cat.skills.map((s) => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}
                  </div>
                </div>
              ))}
            </Card>
          )}

          <Separator />

          {error && (
            <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="flex-1 bg-gradient-to-r from-[hsl(270,55%,55%)] to-[hsl(200,60%,48%)] text-white hover:opacity-90 shadow-lg shadow-[hsl(270,55%,55%,0.25)] py-6 text-base"
            >
              {generating ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5 mr-2" />
              )}
              {generating ? "AI is Enhancing..." : "Generate AI-Enhanced Resume"}
            </Button>
            <Button
              variant="outline"
              onClick={handleSkipGenerate}
              disabled={generating}
              className="py-6"
            >
              Skip AI — Preview As Is
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
