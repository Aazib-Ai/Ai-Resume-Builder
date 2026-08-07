import Link from "next/link";
import {
  FileText,
  Target,
  BarChart3,
  Mail,
  MessageSquare,
  Zap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  Clock,
  Shield,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const features = [
  {
    icon: FileText,
    title: "Smart Resume Builder",
    description: "AI enhances your bullet points with action verbs and quantified achievements automatically.",
    gradient: "from-violet-500 to-indigo-500",
    bg: "bg-violet-50 dark:bg-violet-500/10",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: Target,
    title: "Job Matching",
    description: "Paste any job description — AI tailors your resume and shows a match score instantly.",
    gradient: "from-blue-500 to-cyan-500",
    bg: "bg-blue-50 dark:bg-blue-500/10",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: BarChart3,
    title: "ATS Analysis",
    description: "Real-time ATS compatibility score across formatting, keywords, structure, and impact.",
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Mail,
    title: "Cover Letters",
    description: "Generate personalized cover letters that complement your resume for each application.",
    gradient: "from-rose-500 to-pink-500",
    bg: "bg-rose-50 dark:bg-rose-500/10",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    icon: MessageSquare,
    title: "Interview Prep",
    description: "Get likely interview questions with suggested answers based on your resume and the job.",
    gradient: "from-amber-500 to-orange-500",
    bg: "bg-amber-50 dark:bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    icon: Zap,
    title: "Bullet Enhancer",
    description: "Transform weak bullet points into impact-driven statements with one click.",
    gradient: "from-purple-500 to-violet-500",
    bg: "bg-purple-50 dark:bg-purple-500/10",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
];

const advantages = [
  { icon: Layers, text: "3 Professional Templates" },
  { icon: Clock, text: "Build in Minutes" },
  { icon: Shield, text: "Free & Open Source" },
  { icon: Star, text: "AI-Powered Enhancement" },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-violet-100/60 to-blue-100/40 dark:from-violet-900/15 dark:to-blue-900/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-rose-100/40 to-violet-100/30 dark:from-rose-900/10 dark:to-violet-900/8 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-in stagger-1">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 dark:bg-violet-500/10 border border-violet-200/60 dark:border-violet-500/20 text-xs font-medium text-violet-700 dark:text-violet-300 mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Resume Builder
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] sm:leading-[1.1] mb-6 animate-fade-in stagger-2">
            Build a Resume That
            <br className="hidden sm:inline" />{" "}
            <span className="gradient-text">Lands You the Job</span>
          </h1>

          {/* Sub */}
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed animate-fade-in stagger-3 px-2 sm:px-0">
            Fill in your profile, let AI enhance every detail, tailor to any job description, and download a polished PDF — all in one seamless workflow.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10 sm:mb-14 animate-fade-in stagger-4 w-full sm:w-auto px-4 sm:px-0">
            <Link href="/builder" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto text-base px-8 h-12 gradient-primary text-white hover:opacity-90 transition-opacity shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Start Building — Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#features" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base px-8 h-12 gap-2">
                See Features
              </Button>
            </Link>
          </div>

          {/* Advantage Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in stagger-5">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  {item.text}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold mb-3">
            Six AI Features,{" "}
            <span className="gradient-text">One Workflow</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to create, tailor, and perfect your resume — powered by LLMs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-6 rounded-2xl bg-card border border-border/60 hover:border-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-500/5 animate-fade-in"
                style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}
              >
                <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${feature.iconColor}`} />
                </div>
                <h3 className="text-base font-semibold mb-1.5">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link href="/builder">
            <Button size="lg" className="gradient-primary text-white hover:opacity-90 shadow-lg shadow-violet-500/20 gap-2 h-12 px-10">
              <CheckCircle2 className="w-4 h-4" />
              Start Building Your Resume
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
