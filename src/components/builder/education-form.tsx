"use client";

import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, GraduationCap } from "lucide-react";
import type { Education } from "@/types/resume";

export function EducationForm() {
  const { resumeData, setResumeData } = useResume();

  const addEducation = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      gpa: "",
      highlights: [],
    };
    setResumeData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const updateEducation = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  return (
    <div className="space-y-3">
      {resumeData.education.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-border/60 rounded-xl">
          <GraduationCap className="w-8 h-8 mx-auto text-muted-foreground/30 mb-3" />
          <p className="text-xs text-muted-foreground mb-3">No education added yet</p>
          <Button onClick={addEducation} variant="outline" size="sm" className="gap-1.5 h-8 text-xs">
            <Plus className="w-3.5 h-3.5" /> Add Education
          </Button>
        </div>
      ) : (
        <>
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="p-4 rounded-xl bg-muted/30 border border-border/40 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                  Education #{index + 1}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeEducation(edu.id)}
                  className="text-muted-foreground hover:text-destructive h-7 w-7 p-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <Label className="text-xs text-muted-foreground">Institution</Label>
                  <Input placeholder="Harvard University" value={edu.institution} onChange={(e) => updateEducation(edu.id, "institution", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Degree</Label>
                  <Input placeholder="Bachelor of Science" value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Field of Study</Label>
                  <Input placeholder="Computer Science" value={edu.field} onChange={(e) => updateEducation(edu.id, "field", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Start Date</Label>
                  <Input placeholder="Sep 2020" value={edu.startDate} onChange={(e) => updateEducation(edu.id, "startDate", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">End Date</Label>
                  <Input placeholder="Jun 2024" value={edu.endDate} onChange={(e) => updateEducation(edu.id, "endDate", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <Label className="text-xs text-muted-foreground">GPA (optional)</Label>
                  <Input placeholder="3.8 / 4.0" value={edu.gpa} onChange={(e) => updateEducation(edu.id, "gpa", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
              </div>
            </div>
          ))}
          <Button onClick={addEducation} variant="outline" size="sm" className="w-full gap-1.5 h-9 text-xs border-dashed">
            <Plus className="w-3.5 h-3.5" /> Add Another Education
          </Button>
        </>
      )}
    </div>
  );
}
