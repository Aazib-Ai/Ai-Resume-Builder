import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ResumeProvider } from "@/context/resume-context";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "ResumaAI — AI-Powered Resume Generator",
  description:
    "Build ATS-optimized resumes, tailored cover letters, and ace your interviews — all powered by AI. Free, open-source, and privacy-first.",
  keywords: [
    "resume builder",
    "AI resume",
    "ATS optimization",
    "cover letter generator",
    "interview prep",
    "LLM",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased min-h-screen`}>
        <ResumeProvider>
          <TooltipProvider>
            {children}
          </TooltipProvider>
        </ResumeProvider>
      </body>
    </html>
  );
}
