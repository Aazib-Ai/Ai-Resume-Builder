"use client";

import type { ResumeData } from "@/types/resume";
import { Mail, Phone, MapPin, Link2, Code, Globe, ExternalLink } from "lucide-react";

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

function darkenColor(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.round(r * (1 - amt))}, ${Math.round(g * (1 - amt))}, ${Math.round(b * (1 - amt))})`;
}

export function ModernTemplate({ data, accentColor = "#7c3aed" }: TemplateProps) {
  const p = data.personalInfo;

  return (
    <div id="resume-content" className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header with accent sidebar */}
      <div className="flex">
        {/* Left Accent Bar */}
        <div className="w-2 shrink-0" style={{ background: `linear-gradient(to bottom, ${accentColor}, ${darkenColor(accentColor, 0.2)})` }} />

        <div className="flex-1 p-8">
          {/* Name & Title */}
          <div className="mb-6 resume-header">
            <div className="flex items-center gap-4">
              {p.photo && (
                <img src={p.photo} alt={p.fullName} className="w-16 h-16 rounded-full object-cover border-2 shadow-sm" style={{ borderColor: accentColor }} />
              )}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{p.fullName || "Your Name"}</h1>
                {p.summary && (
                  <p className="text-sm text-gray-600 leading-relaxed mt-1 border-l-2 pl-3" style={{ borderColor: lightenColor(accentColor, 0.7) }}>
                    {p.summary}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-6 pb-4 border-b border-gray-200">
            {p.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" style={{ color: accentColor }} /> {p.email}</span>}
            {p.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" style={{ color: accentColor }} /> {p.phone}</span>}
            {p.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" style={{ color: accentColor }} /> {p.location}</span>}
            {p.linkedin && <span className="flex items-center gap-1"><Link2 className="w-3 h-3" style={{ color: accentColor }} /> {p.linkedin}</span>}
            {p.github && <span className="flex items-center gap-1"><Code className="w-3 h-3" style={{ color: accentColor }} /> {p.github}</span>}
            {p.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" style={{ color: accentColor }} /> {p.portfolio}</span>}
          </div>

          {/* Experience */}
          {data.experience.length > 0 && (
            <section className="mb-6 resume-section">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-4 resume-entry">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{exp.title}</h3>
                      <p className="text-sm text-gray-600">{exp.company}{exp.location ? ` — ${exp.location}` : ""}</p>
                    </div>
                    <span className="text-xs text-gray-500 shrink-0 ml-4">{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="text-xs text-gray-700 pl-3 relative before:content-['•'] before:absolute before:left-0" style={{ color: undefined }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section className="mb-6 resume-section">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 resume-entry">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">{edu.degree} in {edu.field}</h3>
                      <p className="text-sm text-gray-600">{edu.institution}{edu.gpa ? ` — GPA: ${edu.gpa}` : ""}</p>
                    </div>
                    <span className="text-xs text-gray-500 shrink-0 ml-4">{edu.startDate} — {edu.endDate}</span>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section className="mb-6 resume-section">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>Projects</h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-3 resume-entry">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm">{proj.name}</h3>
                    {proj.link && <a href={proj.link} style={{ color: accentColor }}><ExternalLink className="w-3 h-3" /></a>}
                  </div>
                  {proj.description && <p className="text-xs text-gray-600 mt-1">{proj.description}</p>}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded font-medium" style={{ background: lightenColor(accentColor, 0.92), color: accentColor }}>{t}</span>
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
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>Skills</h2>
              <div className="space-y-2">
                {data.skills.map((cat) => (
                  <div key={cat.id}>
                    <span className="text-xs font-semibold text-gray-700">{cat.category}: </span>
                    <span className="text-xs text-gray-600">{cat.skills.join(", ")}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
