"use client";

import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, FolderGit2, X } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/types/resume";

export function ProjectsForm() {
  const { resumeData, setResumeData } = useResume();
  const [techInput, setTechInput] = useState<Record<string, string>>({});

  const addProject = () => {
    const newProj: Project = { id: crypto.randomUUID(), name: "", description: "", technologies: [], link: "", highlights: [] };
    setResumeData((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const updateProject = (id: string, field: string, value: string) => {
    setResumeData((prev) => ({ ...prev, projects: prev.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)) }));
  };

  const addTech = (projId: string) => {
    const tech = techInput[projId]?.trim();
    if (!tech) return;
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projId && !p.technologies.includes(tech) ? { ...p, technologies: [...p.technologies, tech] } : p)),
    }));
    setTechInput((prev) => ({ ...prev, [projId]: "" }));
  };

  const removeTech = (projId: string, tech: string) => {
    setResumeData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projId ? { ...p, technologies: p.technologies.filter((t) => t !== tech) } : p)),
    }));
  };

  const removeProject = (id: string) => {
    setResumeData((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }));
  };

  return (
    <div className="space-y-3">
      {resumeData.projects.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-border/60 rounded-xl">
          <FolderGit2 className="w-8 h-8 mx-auto text-muted-foreground/30 mb-3" />
          <p className="text-xs text-muted-foreground mb-3">No projects added yet</p>
          <Button onClick={addProject} variant="outline" size="sm" className="gap-1.5 h-8 text-xs">
            <Plus className="w-3.5 h-3.5" /> Add Project
          </Button>
        </div>
      ) : (
        <>
          {resumeData.projects.map((proj, index) => (
            <div key={proj.id} className="p-4 rounded-xl bg-muted/30 border border-border/40 space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">Project #{index + 1}</span>
                <Button variant="ghost" size="sm" onClick={() => removeProject(proj.id)} className="text-muted-foreground hover:text-destructive h-7 w-7 p-0">
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Project Name</Label>
                  <Input placeholder="E-Commerce Platform" value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Link (optional)</Label>
                  <Input placeholder="github.com/..." value={proj.link} onChange={(e) => updateProject(proj.id, "link", e.target.value)} className="h-9 text-sm bg-background" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Description</Label>
                <Textarea placeholder="Brief description of the project..." value={proj.description} onChange={(e) => updateProject(proj.id, "description", e.target.value)} className="min-h-[60px] resize-none text-sm bg-background" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">Technologies</Label>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {proj.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="gap-1 pl-2 pr-1 py-0.5 text-xs h-6">
                        {tech}
                        <button onClick={() => removeTech(proj.id, tech)} className="hover:text-destructive ml-0.5">
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                <div className="flex gap-2">
                  <Input
                    placeholder="React, Node.js, MongoDB..."
                    value={techInput[proj.id] || ""}
                    onChange={(e) => setTechInput((prev) => ({ ...prev, [proj.id]: e.target.value }))}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTech(proj.id))}
                    className="flex-1 h-9 text-sm bg-background"
                  />
                  <Button variant="outline" size="sm" onClick={() => addTech(proj.id)} className="h-9 text-xs">Add</Button>
                </div>
              </div>
            </div>
          ))}
          <Button onClick={addProject} variant="outline" size="sm" className="w-full gap-1.5 h-9 text-xs border-dashed">
            <Plus className="w-3.5 h-3.5" /> Add Another Project
          </Button>
        </>
      )}
    </div>
  );
}
