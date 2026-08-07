"use client";

import { useResume } from "@/context/resume-context";
import { PersonalInfoForm } from "@/components/builder/personal-info-form";
import { EducationForm } from "@/components/builder/education-form";
import { ExperienceForm } from "@/components/builder/experience-form";
import { ProjectsForm } from "@/components/builder/projects-form";
import { SkillsForm } from "@/components/builder/skills-form";
import { ColorPicker } from "@/components/builder/color-picker";
import { generateResumePDF } from "@/lib/generate-pdf";
import { ModernTemplate } from "@/components/templates/modern-template";
import { ClassicTemplate } from "@/components/templates/classic-template";
import { MinimalTemplate } from "@/components/templates/minimal-template";
import { ExecutiveTemplate } from "@/components/templates/executive-template";
import { BoldTemplate } from "@/components/templates/bold-template";
import { CreativeTemplate } from "@/components/templates/creative-template";
import { ResumePageContainer } from "@/components/templates/resume-page-container";
import { ATSScorer } from "@/components/ai-panel/ats-scorer";
import { JobMatcher } from "@/components/ai-panel/job-matcher";
import { CoverLetterGenerator } from "@/components/ai-panel/cover-letter-generator";
import { InterviewPrep } from "@/components/ai-panel/interview-prep";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText, User, GraduationCap, Briefcase, FolderGit2, Wrench,
  ChevronDown, ChevronUp, Layout, Type, Minus, Sparkles, ArrowRight,
  Loader2, Download, Eye, Target, BarChart3, Mail, MessageSquare,
  PanelLeftClose, PanelLeftOpen, Wand2, AlertCircle, Columns2, Bold, Palette,
} from "lucide-react";
import { useCallback, useState, useMemo } from "react";

const sections = [
  { id: "personal", label: "Basic Information", icon: User, component: PersonalInfoForm },
  { id: "education", label: "Education", icon: GraduationCap, component: EducationForm },
  { id: "experience", label: "Work Experience", icon: Briefcase, component: ExperienceForm },
  { id: "projects", label: "Projects", icon: FolderGit2, component: ProjectsForm },
  { id: "skills", label: "Skills", icon: Wrench, component: SkillsForm },
];

const templates = [
  { id: "modern", label: "Modern", icon: Layout },
  { id: "classic", label: "Classic", icon: Type },
  { id: "minimal", label: "Minimal", icon: Minus },
  { id: "executive", label: "Executive", icon: Columns2 },
  { id: "bold", label: "Bold", icon: Bold },
  { id: "creative", label: "Creative", icon: Palette },
];

const tabs = [
  { id: "fill", label: "Fill in", icon: FileText },
  { id: "analysis", label: "Analysis", icon: BarChart3 },
  { id: "matching", label: "Matching", icon: Target },
  { id: "cover", label: "Cover Letter", icon: Mail },
  { id: "interview", label: "Interview", icon: MessageSquare },
];

function CompletionRing({ percent }: { percent: number }) {
  const r = 17;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;

  return (
    <div className="completion-ring flex items-center gap-2">
      <svg viewBox="0 0 40 40">
        <circle className="ring-bg" cx="20" cy="20" r={r} />
        <circle
          className="ring-fill"
          cx="20"
          cy="20"
          r={r}
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary">
        {percent}%
      </span>
    </div>
  );
}



export default function BuilderPage() {
  const { resumeData, setResumeData, selectedTemplate, setSelectedTemplate, setGeneratedResume, accentColor, setAccentColor } = useResume();
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["personal"]));
  const [activeTab, setActiveTab] = useState("fill");
  const [generating, setGenerating] = useState(false);
  const [previewCollapsed, setPreviewCollapsed] = useState(false);
  const [quickName, setQuickName] = useState("");
  const [quickRole, setQuickRole] = useState("");
  const [quickGenerating, setQuickGenerating] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);
  const [pdfGenerating, setPdfGenerating] = useState(false);
  const [mobileMode, setMobileMode] = useState<"editor" | "preview">("editor");
  const router = useRouter();

  const handleQuickGenerate = useCallback(async () => {
    if (!quickName.trim() || !quickRole.trim()) return;
    setQuickGenerating(true);
    setQuickError(null);
    try {
      const res = await fetch("/api/generate-from-scratch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: quickName.trim(), jobDescription: quickRole.trim() }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      if (data.resume) {
        setResumeData(data.resume);
        setGeneratedResume(data.resume);
        setOpenSections(new Set(["personal", "education", "experience", "projects", "skills"]));
      }
    } catch (err) {
      setQuickError(err instanceof Error ? err.message : "Failed to generate resume");
    } finally {
      setQuickGenerating(false);
    }
  }, [quickName, quickRole, setResumeData, setGeneratedResume]);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const completion = useMemo(() => {
    let filled = 0;
    const total = 5;
    const p = resumeData.personalInfo;
    if (p.fullName && p.email) filled++;
    if (resumeData.education.length > 0) filled++;
    if (resumeData.experience.length > 0) filled++;
    if (resumeData.projects.length > 0) filled++;
    if (resumeData.skills.length > 0) filled++;
    return Math.round((filled / total) * 100);
  }, [resumeData]);

  const handleGenerate = useCallback(async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/generate-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeData }),
      });
      const data = await res.json();
      if (!data.error) {
        setGeneratedResume(data.resume || resumeData);
        router.push("/preview");
      }
    } catch {
      setGeneratedResume(resumeData);
      router.push("/preview");
    } finally {
      setGenerating(false);
    }
  }, [resumeData, setGeneratedResume, router]);

  const handleDownloadPDF = useCallback(async () => {
    setPdfGenerating(true);
    try {
      const name = resumeData.personalInfo.fullName || "Resume";
      await generateResumePDF({
        filename: `${name.replace(/\s+/g, "_")}_Resume.pdf`,
        download: true,
      });
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setPdfGenerating(false);
    }
  }, [resumeData.personalInfo.fullName]);

  const renderTemplate = () => {
    const props = { data: resumeData, accentColor };
    switch (selectedTemplate) {
      case "classic": return <ClassicTemplate {...props} />;
      case "minimal": return <MinimalTemplate {...props} />;
      case "executive": return <ExecutiveTemplate {...props} />;
      case "bold": return <BoldTemplate {...props} />;
      case "creative": return <CreativeTemplate {...props} />;
      default: return <ModernTemplate {...props} />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <header className="h-13 border-b border-border/40 glass-panel flex items-center px-4 gap-4 shrink-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <FileText className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-bold hidden sm:inline">
            Resuma<span className="text-primary">AI</span>
          </span>
        </Link>

        <Separator orientation="vertical" className="h-5" />

        {/* Tabs */}
        <nav className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth shrink-0 py-1 max-w-[45vw] xs:max-w-[55vw] sm:max-w-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (mobileMode === "preview") setMobileMode("editor");
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="text-[11px] sm:text-xs">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex-1" />

        {/* Completion + Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative scale-90 sm:scale-100">
            <CompletionRing percent={completion} />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleDownloadPDF}
            disabled={pdfGenerating}
            className="h-8 text-xs gap-1.5 flex px-2.5 sm:px-3"
            title="Download PDF"
          >
            {pdfGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            <span className="hidden xs:inline">{pdfGenerating ? "..." : "PDF"}</span>
          </Button>

          <Button
            size="sm"
            onClick={handleGenerate}
            disabled={generating}
            className="h-8 text-xs gap-1.5 gradient-primary text-white hover:opacity-90 shadow-sm px-2.5 sm:px-3"
          >
            {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            <span className="hidden xs:inline">{generating ? "Generating..." : "Generate"}</span>
          </Button>
        </div>
      </header>

      {/* Mobile View Mode Switcher Bar (< lg screens) */}
      <div className="lg:hidden flex items-center justify-between px-3 py-1.5 border-b border-border/30 bg-muted/40 shrink-0">
        <div className="flex items-center gap-1 bg-background p-1 rounded-lg border border-border/60 w-full shadow-2xs">
          <button
            onClick={() => setMobileMode("editor")}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              mobileMode === "editor"
                ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Form Editor
          </button>
          <button
            onClick={() => setMobileMode("preview")}
            className={`flex-1 py-1.5 px-3 rounded-md text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
              mobileMode === "preview"
                ? "bg-primary text-primary-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT: Form Panel */}
        <div className={`${mobileMode === "editor" ? "flex" : "hidden"} ${previewCollapsed ? 'lg:flex-1' : 'w-full lg:w-[480px] xl:w-[520px]'} lg:flex border-r border-border/40 flex-col shrink-0 panel-transition h-full overflow-hidden`}>
          {/* Section Title */}
          <div className="px-5 py-3 border-b border-border/30 bg-muted/30 flex items-center justify-between shrink-0">
            <div>
              <h1 className="text-sm font-semibold">Resume Builder</h1>
              <p className="text-[11px] text-muted-foreground mt-0.5">Fill in your information below</p>
            </div>
            <button
              onClick={() => setPreviewCollapsed(!previewCollapsed)}
              className="hidden lg:block p-1.5 rounded-lg hover:bg-accent text-muted-foreground"
              title="Toggle preview column width"
            >
              {previewCollapsed ? <PanelLeftClose className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Scrollable Sections */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === "fill" && (
              <div className="divide-y divide-border/30">
                {/* Quick Generate Card */}
                <div className="p-5">
                  <div className="rounded-xl border border-primary/20 bg-gradient-to-br from-violet-500/5 via-blue-500/5 to-cyan-500/5 p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                        <Wand2 className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold">AI Quick Generate</h3>
                        <p className="text-[11px] text-muted-foreground">Enter your name & target role — AI builds your resume</p>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={quickName}
                        onChange={(e) => setQuickName(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-border/60 bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                      />
                      <textarea
                        placeholder={"Target job role or paste a job description...\ne.g. 'Senior Frontend Developer at a fintech startup'"}
                        value={quickRole}
                        onChange={(e) => setQuickRole(e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 text-sm rounded-lg border border-border/60 bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all resize-none"
                      />
                      <Button
                        onClick={handleQuickGenerate}
                        disabled={quickGenerating || !quickName.trim() || !quickRole.trim()}
                        className="w-full h-10 bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:opacity-90 shadow-lg shadow-violet-500/20 gap-2 text-sm font-medium"
                      >
                        {quickGenerating ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            AI is generating your resume...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            Generate Resume with AI
                          </>
                        )}
                      </Button>

                      {quickError && (
                        <div className="flex items-start gap-2 p-2.5 rounded-lg bg-destructive/10 text-destructive text-xs">
                          <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          {quickError}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-border/50" />
                    <span className="text-[11px] text-muted-foreground font-medium">OR FILL IN MANUALLY</span>
                    <div className="flex-1 h-px bg-border/50" />
                  </div>
                </div>

                {sections.map((section) => {
                  const Icon = section.icon;
                  const isOpen = openSections.has(section.id);
                  const Component = section.component;
                  return (
                    <div key={section.id}>
                      {/* Section Header */}
                      <button
                        onClick={() => toggleSection(section.id)}
                        className="section-header w-full flex items-center justify-between px-5 py-3.5 text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            isOpen
                              ? "bg-primary/8 text-primary"
                              : "bg-muted text-muted-foreground group-hover:bg-primary/5 group-hover:text-primary/60"
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className={`text-sm font-medium ${isOpen ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                            {section.label}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground" />
                        )}
                      </button>

                      {/* Section Content */}
                      {isOpen && (
                        <div className="px-5 pb-5 animate-fade-in">
                          <Component />
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Generate Button at bottom */}
                <div className="p-5">
                  <Button
                    onClick={handleGenerate}
                    disabled={generating}
                    className="w-full h-11 gradient-primary text-white hover:opacity-90 shadow-lg shadow-violet-500/15 gap-2 text-sm font-medium"
                  >
                    {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {generating ? "AI is Enhancing..." : "Generate AI-Enhanced Resume"}
                    {!generating && <ArrowRight className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            )}

            {activeTab === "analysis" && (
              <div className="p-5">
                <ATSScorer />
              </div>
            )}

            {activeTab === "matching" && (
              <div className="p-5">
                <JobMatcher />
              </div>
            )}

            {activeTab === "cover" && (
              <div className="p-5">
                <CoverLetterGenerator />
              </div>
            )}

            {activeTab === "interview" && (
              <div className="p-5">
                <InterviewPrep />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Preview */}
        <div className={`${mobileMode === "preview" ? "flex" : "hidden"} ${previewCollapsed ? 'lg:hidden' : 'lg:flex'} flex-1 flex-col bg-muted/30 w-full overflow-hidden`}>
          {/* Preview Header */}
          <div className="px-3 py-2 border-b border-border/30 flex items-center justify-between shrink-0 bg-background/80 flex-wrap gap-2">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 max-w-full">
              <span className="text-xs font-medium text-muted-foreground shrink-0 hidden sm:inline">Template:</span>
              <div className="flex items-center gap-1 bg-muted/60 rounded-lg p-0.5 overflow-x-auto no-scrollbar max-w-full">
                {templates.map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setSelectedTemplate(t.id)}
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap ${
                        selectedTemplate === t.id
                          ? "bg-background text-foreground shadow-sm font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="shrink-0">
                <ColorPicker value={accentColor} onChange={setAccentColor} />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0">
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownloadPDF}
                disabled={pdfGenerating}
                className="h-7 text-xs gap-1.5"
              >
                {pdfGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
                {pdfGenerating ? "..." : "Download"}
              </Button>
              <button
                onClick={() => setPreviewCollapsed(true)}
                className="hidden lg:block p-1.5 rounded-lg hover:bg-accent text-muted-foreground"
                title="Collapse preview"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Resume */}
          <div className="flex-1 overflow-x-auto overflow-y-auto p-2 sm:p-6 flex justify-center items-start">
            <div className="w-full max-w-[210mm] origin-top scale-[0.42] xs:scale-[0.52] sm:scale-[0.72] xl:scale-[0.8] transition-transform">
              <ResumePageContainer>
                {renderTemplate()}
              </ResumePageContainer>
            </div>
          </div>
        </div>

        {/* Collapsed Preview Toggle */}
        {previewCollapsed && (
          <button
            onClick={() => setPreviewCollapsed(false)}
            className="hidden lg:flex flex-col items-center justify-center gap-2 w-10 border-l border-border/40 bg-muted/20 hover:bg-muted/40 transition-colors text-muted-foreground"
          >
            <PanelLeftOpen className="w-4 h-4" />
            <span className="text-[10px] font-medium writing-mode-vertical" style={{ writingMode: "vertical-rl" }}>
              Preview
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
