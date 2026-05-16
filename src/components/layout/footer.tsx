import { FileText, Code } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-5 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-primary/60" />
          <span>ResumaAI — Built with Next.js, shadcn/ui & OpenRouter</span>
        </div>
        <a href="#" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
          BSCS 6th Semester Project
          <Code className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
