"use client";

import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Briefcase, Sparkles, Loader2, X } from "lucide-react";
import { useState } from "react";
import type { Experience } from "@/types/resume";

export function ExperienceForm() {
  const { resumeData, setResumeData } = useResume();
  const [enhancingBullet, setEnhancingBullet] = useState<string | null>(null);

  const addExperience = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: "",
      title: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    };
    setResumeData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExp],
    }));
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const updateBullet = (expId: string, bulletIndex: number, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = [...exp.bullets];
        newBullets[bulletIndex] = value;
        return { ...exp, bullets: newBullets };
      }),
    }));
  };

  const addBullet = (expId: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === expId ? { ...exp, bullets: [...exp.bullets, ""] } : exp
      ),
    }));
  };

  const removeBullet = (expId: string, bulletIndex: number) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => {
        if (exp.id !== expId) return exp;
        return { ...exp, bullets: exp.bullets.filter((_, i) => i !== bulletIndex) };
      }),
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const enhanceBullet = async (expId: string, bulletIndex: number, bulletText: string) => {
    if (!bulletText.trim()) return;
    const key = `${expId}-${bulletIndex}`;
    setEnhancingBullet(key);
    try {
      const res = await fetch("/api/enhance-bullet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bullet: bulletText }),
      });
      const data = await res.json();
      if (data.enhanced) updateBullet(expId, bulletIndex, data.enhanced);
    } catch (error) {
      console.error("Failed to enhance bullet:", error);
    } finally {
      setEnhancingBullet(null);
    }
  };

  return (
    <div className="space-y-3">
      {resumeData.experience.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-border/60 rounded-xl">
          <Briefcase className="w-8 h-8 mx-auto text-muted-foreground/30 mb-3" />
          <p className="text-xs text-muted-foreground mb-3">No experience added yet</p>
          <Button onClick={addExperience} variant="outline" size="sm" className="gap-1.5 h-8 text-xs">
            <Plus className="w-3.5 h-3.5" /> Add Experience
          </Button>
        </div>
      ) : (
        <>
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="p-4 rounded-xl bg-muted/30 border border-border/40 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                  Experience #{index + 1}
                </span>
                <Button variant="ghost" size="sm" onClick={() => removeExperience(exp.id)} className="text-muted-foreground hover:text-destructive h-7 w-7 p-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Company</Label>
                  <Input placeholder="Google" value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Job Title</Label>
                  <Input placeholder="Software Engineer" value={exp.title} onChange={(e) => updateExperience(exp.id, "title", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Location</Label>
                  <Input placeholder="Mountain View, CA" value={exp.location} onChange={(e) => updateExperience(exp.id, "location", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">Start</Label>
                    <Input placeholder="Jan 2023" value={exp.startDate} onChange={(e) => updateExperience(exp.id, "startDate", e.target.value)} className="h-9 text-sm bg-background" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs text-muted-foreground">End</Label>
                    <Input placeholder={exp.current ? "Present" : "Dec 2024"} value={exp.current ? "Present" : exp.endDate} disabled={exp.current} onChange={(e) => updateExperience(exp.id, "endDate", e.target.value)} className="h-9 text-sm bg-background" />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, "current", e.target.checked)} className="rounded border-border w-3.5 h-3.5" />
                <span className="text-xs text-muted-foreground">Currently working here</span>
              </label>

              {/* Bullets */}
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Key Achievements</Label>
                {exp.bullets.map((bullet, bIdx) => {
                  const bulletKey = `${exp.id}-${bIdx}`;
                  const isEnhancing = enhancingBullet === bulletKey;
                  return (
                    <div key={bIdx} className="flex gap-1.5 items-start">
                      <span className="text-muted-foreground/40 mt-2 text-xs">•</span>
                      <Textarea
                        placeholder="Describe what you did and the impact..."
                        value={bullet}
                        onChange={(e) => updateBullet(exp.id, bIdx, e.target.value)}
                        className="min-h-[36px] resize-none flex-1 text-sm bg-background"
                        rows={1}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => enhanceBullet(exp.id, bIdx, bullet)}
                        disabled={isEnhancing || !bullet.trim()}
                        className="shrink-0 h-8 w-8 p-0 text-primary/60 hover:text-primary border-primary/20 hover:border-primary/40 hover:bg-primary/5"
                        title="Enhance with AI"
                      >
                        {isEnhancing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      </Button>
                      {exp.bullets.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={() => removeBullet(exp.id, bIdx)} className="text-muted-foreground/40 hover:text-destructive h-8 w-8 p-0 shrink-0">
                          <X className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  );
                })}
                <Button variant="ghost" size="sm" onClick={() => addBullet(exp.id)} className="text-xs text-muted-foreground gap-1 h-7 px-2">
                  <Plus className="w-3 h-3" /> Add bullet
                </Button>
              </div>
            </div>
          ))}
          <Button onClick={addExperience} variant="outline" size="sm" className="w-full gap-1.5 h-9 text-xs border-dashed">
            <Plus className="w-3.5 h-3.5" /> Add Another Experience
          </Button>
        </>
      )}
    </div>
  );
}
