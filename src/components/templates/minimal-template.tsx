"use client";

import type { ResumeData } from "@/types/resume";
import { ExternalLink } from "lucide-react";

interface TemplateProps {
  data: ResumeData;
  accentColor?: string;
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function lightenColor(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.round(r + (255 - r) * amt)}, ${Math.round(g + (255 - g) * amt)}, ${Math.round(b + (255 - b) * amt)})`;
}

export function MinimalTemplate({ data, accentColor = "#7c3aed" }: TemplateProps) {
  const p = data.personalInfo;

  return (
    <div id="resume-content" className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl p-10" style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      {/* Name */}
      <div className="mb-8 resume-header">
        <h1 className="text-4xl font-light tracking-tight text-gray-900">{p.fullName || "Your Name"}</h1>
        <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
          {p.github && <span>{p.github}</span>}
          {p.portfolio && <span>{p.portfolio}</span>}
        </div>
      </div>

      {/* Summary */}
      {p.summary && (
        <section className="mb-8 resume-section">
          <p className="text-xs text-gray-600 leading-relaxed max-w-[85%]">{p.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-8 resume-section">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] mb-4" style={{ color: accentColor }}>Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5 resume-entry">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-sm font-medium">{exp.title} <span className="font-normal text-gray-500">at {exp.company}</span></h3>
                <span className="text-[11px] text-gray-400 shrink-0 ml-4">{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
              </div>
              <ul className="space-y-1 mt-2">
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <li key={i} className="text-xs text-gray-600 pl-3 relative before:content-['—'] before:absolute before:left-0 before:text-gray-300">{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-8 resume-section">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] mb-4" style={{ color: accentColor }}>Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3 flex justify-between items-baseline resume-entry">
              <div>
                <span className="text-sm font-medium">{edu.degree} in {edu.field}</span>
                <span className="text-sm text-gray-500"> — {edu.institution}</span>
                {edu.gpa && <span className="text-xs text-gray-400 ml-2">GPA: {edu.gpa}</span>}
              </div>
              <span className="text-[11px] text-gray-400 shrink-0 ml-4">{edu.startDate} — {edu.endDate}</span>
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-8 resume-section">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] mb-4" style={{ color: accentColor }}>Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4 resume-entry">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium">{proj.name}</h3>
                {proj.link && <a href={proj.link} className="hover:opacity-80" style={{ color: accentColor }}><ExternalLink className="w-3 h-3" /></a>}
              </div>
              {proj.description && <p className="text-xs text-gray-500 mt-1">{proj.description}</p>}
              {proj.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {proj.technologies.map((t) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full border border-gray-200 text-gray-500">{t}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="resume-section">
          <h2 className="text-xs font-medium uppercase tracking-[0.2em] mb-4" style={{ color: accentColor }}>Skills</h2>
          <div className="space-y-2">
            {data.skills.map((cat) => (
              <div key={cat.id}>
                <span className="text-xs font-medium text-gray-700">{cat.category}</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {cat.skills.map((s) => (
                    <span key={s} className="text-[10px] px-2 py-0.5 rounded-full text-gray-600" style={{ background: lightenColor(accentColor, 0.92) }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
