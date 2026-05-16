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

export function BoldTemplate({ data, accentColor = "#7c3aed" }: TemplateProps) {
  const p = data.personalInfo;

  return (
    <div id="resume-content" className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="flex">
        {/* DARK LEFT SIDEBAR */}
        <div className="w-[30%] shrink-0 bg-gray-900 text-white p-6 flex flex-col">
          {/* Photo / Initials circle */}
          <div className="mb-5 resume-header">
            {p.photo ? (
              <img src={p.photo} alt={p.fullName} className="w-24 h-24 rounded-full mx-auto border-4 object-cover" style={{ borderColor: accentColor }} />
            ) : (
              <div className="w-24 h-24 rounded-full mx-auto border-4 flex items-center justify-center text-2xl font-bold" style={{ borderColor: accentColor, background: darkenColor(accentColor, 0.3) }}>
                {p.fullName ? p.fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "?"}
              </div>
            )}
            <h1 className="text-lg font-bold text-center mt-3 leading-tight">{p.fullName || "Your Name"}</h1>
          </div>

          {/* Contact */}
          <div className="mb-5">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 pb-1 border-b" style={{ color: accentColor, borderColor: accentColor }}>Contact</h2>
            <div className="space-y-2">
              {p.email && <div className="text-[11px] text-gray-300"><p className="text-[9px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: accentColor }}>Email</p><p className="break-all">{p.email}</p></div>}
              {p.phone && <div className="text-[11px] text-gray-300"><p className="text-[9px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: accentColor }}>Phone</p><p>{p.phone}</p></div>}
              {p.location && <div className="text-[11px] text-gray-300"><p className="text-[9px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: accentColor }}>Address</p><p>{p.location}</p></div>}
              {p.linkedin && <div className="text-[11px] text-gray-300"><p className="text-[9px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: accentColor }}>LinkedIn</p><p className="break-all">{p.linkedin}</p></div>}
              {p.github && <div className="text-[11px] text-gray-300"><p className="text-[9px] font-semibold uppercase tracking-wider mb-0.5" style={{ color: accentColor }}>GitHub</p><p className="break-all">{p.github}</p></div>}
            </div>
          </div>

          {/* Education */}
          {data.education.length > 0 && (
            <div className="mb-5 resume-section">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 pb-1 border-b" style={{ color: accentColor, borderColor: accentColor }}>Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 resume-entry">
                  <h3 className="text-[11px] font-semibold text-white">{edu.degree}</h3>
                  <p className="text-[10px] text-gray-400">{edu.field}</p>
                  <p className="text-[10px] text-gray-400">{edu.institution}</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">{edu.startDate} — {edu.endDate}{edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="resume-section">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 pb-1 border-b" style={{ color: accentColor, borderColor: accentColor }}>Skills</h2>
              {data.skills.map((cat) => (
                <div key={cat.id} className="mb-2.5">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-gray-400 mb-1">{cat.category}</p>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span key={s} className="text-[9px] px-1.5 py-0.5 rounded text-white font-medium" style={{ background: `${accentColor}33`, border: `1px solid ${accentColor}55` }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 p-7">
          {p.summary && (
            <section className="mb-6 resume-section">
              <h2 className="text-base font-bold mb-2" style={{ color: accentColor }}>SUMMARY</h2>
              <p className="text-xs text-gray-600 leading-relaxed">{p.summary}</p>
            </section>
          )}

          {data.experience.length > 0 && (
            <section className="mb-6 resume-section">
              <h2 className="text-base font-bold mb-3" style={{ color: accentColor }}>EXPERIENCE</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-5 resume-entry">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-xs text-gray-500">{exp.company}{exp.location ? `, ${exp.location}` : ""}</p>
                    </div>
                    <span className="text-[10px] font-medium shrink-0 ml-3 px-2 py-0.5 rounded" style={{ background: lightenColor(accentColor, 0.92), color: accentColor }}>{exp.startDate} — {exp.current ? "Present" : exp.endDate}</span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li key={i} className="text-xs text-gray-600 pl-3 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {data.projects.length > 0 && (
            <section className="mb-6 resume-section">
              <h2 className="text-base font-bold mb-3" style={{ color: accentColor }}>PROJECTS</h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4 resume-entry">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-900">{proj.name}</h3>
                    {proj.link && <a href={proj.link} style={{ color: accentColor }}><ExternalLink className="w-3 h-3" /></a>}
                  </div>
                  {proj.description && <p className="text-xs text-gray-600 mt-1">{proj.description}</p>}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-[9px] px-1.5 py-0.5 rounded font-medium" style={{ background: lightenColor(accentColor, 0.92), color: accentColor }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
