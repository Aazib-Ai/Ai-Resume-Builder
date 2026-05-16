export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  summary: string;
  photo: string; // base64 data URL or empty string
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  skills: string[];
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
}

export interface ATSScore {
  overall: number;
  categories: {
    formatting: { score: number; suggestions: string[] };
    keywords: { score: number; suggestions: string[] };
    structure: { score: number; suggestions: string[] };
    impact: { score: number; suggestions: string[] };
  };
}

export interface CoverLetterData {
  content: string;
  tone: "professional" | "friendly" | "academic";
}

export interface InterviewQuestion {
  category: "technical" | "behavioral" | "situational";
  question: string;
  suggestedAnswer: string;
}

export interface TailoredResult {
  resume: ResumeData;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  suggestions: string[];
}

export const emptyResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    photo: "",
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
};
