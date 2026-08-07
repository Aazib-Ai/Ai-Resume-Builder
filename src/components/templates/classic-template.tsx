"use client";

import type { ResumeData } from "@/types/resume";
import { ExternalLink } from "lucide-react";
import { normalizeHex } from "@/lib/color-utils";

interface TemplateProps {
  data: ResumeData;
  accentColor?: string;
}

export function ClassicTemplate({ data, accentColor: rawAccentColor = "#7c3aed" }: TemplateProps) {
  const accentColor = normalizeHex(rawAccentColor);
  const p = data.personalInfo;

  return (
    <div id="resume-content" className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl p-10" style={{ fontFamily: "'Times New Roman', Georgia, serif" }}>
      {/* Name */}
      <div className="text-center mb-4 pb-3 border-b-2 resume-header" style={{ borderColor: accentColor }}>
        <h1 className="text-3xl font-bold tracking-wide uppercase">{p.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap justify-center gap-3 mt-2 text-xs text-gray-600">
          {p.email && <span>{p.email}</span>}
          {p.phone && <><span>•</span><span>{p.phone}</span></>}
          {p.location && <><span>•</span><span>{p.location}</span></>}
          {p.linkedin && <><span>•</span><span>{p.linkedin}</span></>}
          {p.github && <><span>•</span><span>{p.github}</span></>}
        </div>
      </div>

      {/* Summary */}
      {p.summary && (
        <section className="mb-5 resume-section">
          <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2" style={{ borderColor: accentColor, color: accentColor }}>Professional Summary</h2>
          <p className="text-xs text-gray-700 leading-relaxed">{p.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-5 resume-section">
          <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2" style={{ borderColor: accentColor, color: accentColor }}>Professional Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4 resume-entry">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="font-bold text-sm">{exp.title}</span>
                  <span className="text-sm text-gray-600"> — {exp.company}</span>
                  {exp.location && <span className="text-xs text-gray-500"> ({exp.location})</span>}
                </div>
                <span className="text-xs text-gray-500 italic shrink-0 ml-4">{exp.startDate} – {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <ul className="mt-1.5 space-y-1 ml-4">
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} className="text-xs text-gray-700 list-disc">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-5 resume-section">
          <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2" style={{ borderColor: accentColor, color: accentColor }}>Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-2 flex justify-between items-baseline resume-entry">
              <div>
                <span className="font-bold text-sm">{edu.degree} in {edu.field}</span>
                <span className="text-sm text-gray-600"> — {edu.institution}</span>
                {edu.gpa && <span className="text-xs text-gray-500"> (GPA: {edu.gpa})</span>}
              </div>
              <span className="text-xs text-gray-500 italic shrink-0 ml-4">{edu.startDate} – {edu.endDate}</span>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-5 resume-section">
          <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2" style={{ borderColor: accentColor, color: accentColor }}>Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-3 resume-entry">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">{proj.name}</span>
                {proj.link && <a href={proj.link} style={{ color: accentColor }}><ExternalLink className="w-3 h-3" /></a>}
              </div>
              {proj.description && <p className="text-xs text-gray-600 mt-0.5">{proj.description}</p>}
              {proj.technologies.length > 0 && <p className="text-xs text-gray-500 mt-1 italic">Technologies: {proj.technologies.join(", ")}</p>}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="resume-section">
          <h2 className="text-sm font-bold uppercase border-b pb-1 mb-2" style={{ borderColor: accentColor, color: accentColor }}>Skills</h2>
          <div className="space-y-1">
            {data.skills.map((cat) => (
              <div key={cat.id} className="text-xs">
                <span className="font-bold">{cat.category}:</span>{" "}
                <span className="text-gray-600">{cat.skills.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
