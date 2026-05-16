"use client";

import { useResume } from "@/context/resume-context";
import { generateResumePDF } from "@/lib/generate-pdf";
import { ColorPicker } from "@/components/builder/color-picker";
import { ModernTemplate } from "@/components/templates/modern-template";
import { ClassicTemplate } from "@/components/templates/classic-template";
import { MinimalTemplate } from "@/components/templates/minimal-template";
import { ExecutiveTemplate } from "@/components/templates/executive-template";
import { BoldTemplate } from "@/components/templates/bold-template";
import { CreativeTemplate } from "@/components/templates/creative-template";
import { JobMatcher } from "@/components/ai-panel/job-matcher";
import { ATSScorer } from "@/components/ai-panel/ats-scorer";
import { CoverLetterGenerator } from "@/components/ai-panel/cover-letter-generator";
import { InterviewPrep } from "@/components/ai-panel/interview-prep";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Download, FileText, Layout, Type, Minus, Target, BarChart3,
  Mail, MessageSquare, ArrowLeft, Sparkles, Columns2, Bold, Palette,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useRef, useCallback, useState } from "react";

const templates = [
  { id: "modern", label: "Modern", icon: Layout },
  { id: "classic", label: "Classic", icon: Type },
  { id: "minimal", label: "Minimal", icon: Minus },
  { id: "executive", label: "Executive", icon: Columns2 },
  { id: "bold", label: "Bold", icon: Bold },
  { id: "creative", label: "Creative", icon: Palette },
];

export default function PreviewPage() {
  const { generatedResume, resumeData, selectedTemplate, setSelectedTemplate, accentColor, setAccentColor } = useResume();
  const printRef = useRef<HTMLDivElement>(null);
  const [pdfGenerating, setPdfGenerating] = useState(false);

  const data = generatedResume || resumeData;

  const handleDownloadPDF = useCallback(async () => {
    setPdfGenerating(true);
    try {
      const name = data.personalInfo.fullName || "Resume";
      await generateResumePDF({
        filename: `${name.replace(/\s+/g, "_")}_Resume.pdf`,
        download: true,
      });
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setPdfGenerating(false);
    }
  }, [data.personalInfo.fullName]);

  const hasData = data.personalInfo.fullName || data.experience.length > 0 || data.education.length > 0;

  if (!hasData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <FileText className="w-16 h-16 mx-auto text-muted-foreground/30 mb-6" />
        <h1 className="text-2xl font-bold mb-3">No Resume Data Yet</h1>
        <p className="text-muted-foreground mb-8">
          Fill out your profile in the Builder first, then come back to preview and enhance.
        </p>
        <Link href="/builder">
          <Button className="bg-gradient-to-r from-[hsl(270,55%,55%)] to-[hsl(200,60%,48%)] text-white">
            <Sparkles className="w-4 h-4 mr-2" /> Go to Builder
          </Button>
        </Link>
      </div>
    );
  }

  const renderTemplate = () => {
    const props = { data, accentColor };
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
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link href="/builder">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Builder
            </Button>
          </Link>
          <Separator orientation="vertical" className="h-6" />
          <h1 className="text-xl font-bold">Resume Preview</h1>
        </div>
        <Button
          onClick={handleDownloadPDF}
          disabled={pdfGenerating}
          className="bg-gradient-to-r from-[hsl(270,55%,55%)] to-[hsl(200,60%,48%)] text-white hover:opacity-90 shadow-lg gap-2"
        >
          {pdfGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          {pdfGenerating ? "Generating..." : "Download PDF"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* Left: Resume Preview */}
        <div>
          {/* Template Switcher + Color Picker */}
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {templates.map((t) => {
              const Icon = t.icon;
              return (
                <Button
                  key={t.id}
                  variant={selectedTemplate === t.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTemplate(t.id)}
                  className={`gap-2 ${selectedTemplate === t.id ? "bg-primary text-primary-foreground" : ""}`}
                >
                  <Icon className="w-4 h-4" />
                  {t.label}
                </Button>
              );
            })}

            <div className="ml-2">
              <ColorPicker value={accentColor} onChange={setAccentColor} />
            </div>
          </div>

          {/* Resume */}
          <div ref={printRef} className="overflow-auto rounded-xl border border-border/30 bg-gray-100 p-4 sm:p-8">
            {renderTemplate()}
          </div>
        </div>

        {/* Right: AI Tools Panel */}
        <div className="space-y-4">
          <Card className="p-4 glass">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="font-bold">AI Tools</h2>
            </div>

            <Tabs defaultValue="match" className="w-full">
              <TabsList className="grid grid-cols-4 w-full mb-4 h-auto">
                <TabsTrigger value="match" className="text-xs py-2 px-1 flex flex-col gap-1 h-auto">
                  <Target className="w-4 h-4" />
                  Match
                </TabsTrigger>
                <TabsTrigger value="ats" className="text-xs py-2 px-1 flex flex-col gap-1 h-auto">
                  <BarChart3 className="w-4 h-4" />
                  ATS
                </TabsTrigger>
                <TabsTrigger value="cover" className="text-xs py-2 px-1 flex flex-col gap-1 h-auto">
                  <Mail className="w-4 h-4" />
                  Cover
                </TabsTrigger>
                <TabsTrigger value="interview" className="text-xs py-2 px-1 flex flex-col gap-1 h-auto">
                  <MessageSquare className="w-4 h-4" />
                  Prep
                </TabsTrigger>
              </TabsList>

              <TabsContent value="match">
                <JobMatcher />
              </TabsContent>
              <TabsContent value="ats">
                <ATSScorer />
              </TabsContent>
              <TabsContent value="cover">
                <CoverLetterGenerator />
              </TabsContent>
              <TabsContent value="interview">
                <InterviewPrep />
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
