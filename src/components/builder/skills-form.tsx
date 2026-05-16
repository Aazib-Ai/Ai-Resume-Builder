"use client";

import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Wrench, X } from "lucide-react";
import { useState } from "react";
import type { SkillCategory } from "@/types/resume";

const defaultCategories = ["Technical Skills", "Frameworks & Tools", "Soft Skills", "Languages"];

export function SkillsForm() {
  const { resumeData, setResumeData } = useResume();
  const [skillInput, setSkillInput] = useState<Record<string, string>>({});

  const addCategory = (name?: string) => {
    const newCat: SkillCategory = { id: crypto.randomUUID(), category: name || "New Category", skills: [] };
    setResumeData((prev) => ({ ...prev, skills: [...prev.skills, newCat] }));
  };

  const updateCategoryName = (id: string, name: string) => {
    setResumeData((prev) => ({ ...prev, skills: prev.skills.map((c) => (c.id === id ? { ...c, category: name } : c)) }));
  };

  const addSkill = (catId: string) => {
    const skill = skillInput[catId]?.trim();
    if (!skill) return;
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.map((c) => (c.id === catId && !c.skills.includes(skill) ? { ...c, skills: [...c.skills, skill] } : c)),
    }));
    setSkillInput((prev) => ({ ...prev, [catId]: "" }));
  };

  const removeSkill = (catId: string, skill: string) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.map((c) => (c.id === catId ? { ...c, skills: c.skills.filter((s) => s !== skill) } : c)),
    }));
  };

  const removeCategory = (id: string) => {
    setResumeData((prev) => ({ ...prev, skills: prev.skills.filter((c) => c.id !== id) }));
  };

  return (
    <div className="space-y-3">
      {resumeData.skills.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-border/60 rounded-xl">
          <Wrench className="w-8 h-8 mx-auto text-muted-foreground/30 mb-3" />
          <p className="text-xs text-muted-foreground mb-3">Quick add a category:</p>
          <div className="flex flex-wrap justify-center gap-1.5">
            {defaultCategories.map((cat) => (
              <Button key={cat} onClick={() => addCategory(cat)} variant="outline" size="sm" className="h-7 text-xs">
                <Plus className="w-3 h-3 mr-1" /> {cat}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {resumeData.skills.map((cat) => (
            <div key={cat.id} className="p-4 rounded-xl bg-muted/30 border border-border/40 space-y-2.5 animate-fade-in">
              <div className="flex items-center justify-between gap-2">
                <Input
                  value={cat.category}
                  onChange={(e) => updateCategoryName(cat.id, e.target.value)}
                  className="font-medium text-sm bg-transparent border-none px-0 h-7 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <Button variant="ghost" size="sm" onClick={() => removeCategory(cat.id)} className="text-muted-foreground hover:text-destructive h-7 w-7 p-0 shrink-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
              {cat.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="gap-1 pl-2 pr-1 py-0.5 text-xs h-6">
                      {skill}
                      <button onClick={() => removeSkill(cat.id, skill)} className="hover:text-destructive ml-0.5">
                        <X className="w-2.5 h-2.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <Input
                  placeholder="Type a skill and press Enter..."
                  value={skillInput[cat.id] || ""}
                  onChange={(e) => setSkillInput((prev) => ({ ...prev, [cat.id]: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill(cat.id))}
                  className="flex-1 h-9 text-sm bg-background"
                />
                <Button variant="outline" size="sm" onClick={() => addSkill(cat.id)} className="h-9 text-xs">Add</Button>
              </div>
            </div>
          ))}
          <Button onClick={() => addCategory()} variant="outline" size="sm" className="w-full gap-1.5 h-9 text-xs border-dashed">
            <Plus className="w-3.5 h-3.5" /> Add Another Category
          </Button>
        </>
      )}
    </div>
  );
}
