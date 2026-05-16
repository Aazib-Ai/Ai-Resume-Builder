"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { ResumeData, emptyResumeData } from "@/types/resume";

interface ResumeContextType {
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  updatePersonalInfo: (field: string, value: string) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  generatedResume: ResumeData | null;
  setGeneratedResume: (data: ResumeData | null) => void;
  selectedTemplate: string;
  setSelectedTemplate: (template: string) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  jobDescription: string;
  setJobDescription: (jd: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

const STORAGE_KEY = "resuma-ai-data";

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [resumeData, setResumeData] = useState<ResumeData>(emptyResumeData);
  const [currentStep, setCurrentStep] = useState(0);
  const [generatedResume, setGeneratedResume] = useState<ResumeData | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");
  const [accentColor, setAccentColor] = useState("#7c3aed");
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.resumeData) setResumeData(parsed.resumeData);
        if (parsed.generatedResume) setGeneratedResume(parsed.generatedResume);
        if (parsed.selectedTemplate) setSelectedTemplate(parsed.selectedTemplate);
        if (parsed.accentColor) setAccentColor(parsed.accentColor);
        if (parsed.jobDescription) setJobDescription(parsed.jobDescription);
      }
    } catch {
      // Ignore parse errors
    }
    setHydrated(true);
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ resumeData, generatedResume, selectedTemplate, accentColor, jobDescription })
      );
    } catch {
      // Ignore storage errors
    }
  }, [resumeData, generatedResume, selectedTemplate, accentColor, jobDescription, hydrated]);

  const updatePersonalInfo = useCallback((field: string, value: string) => {
    setResumeData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setResumeData,
        updatePersonalInfo,
        currentStep,
        setCurrentStep,
        generatedResume,
        setGeneratedResume,
        selectedTemplate,
        setSelectedTemplate,
        accentColor,
        setAccentColor,
        jobDescription,
        setJobDescription,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
}
