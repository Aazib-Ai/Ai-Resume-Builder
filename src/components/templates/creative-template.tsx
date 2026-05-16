"use client";

import type { ResumeData } from "@/types/resume";
import { Mail, Phone, Globe, ExternalLink } from "lucide-react";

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

export function CreativeTemplate({ data, accentColor = "#eab308" }: TemplateProps) {
  const p = data.personalInfo;

  return (
    <div id="resume-content" className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* HEADER */}
      <div className="resume-header px-8 pt-8 pb-6">
        <div className="flex items-end justify-between mb-4">
          <div className="flex items-center gap-4">
            {p.photo && (
              <img src={p.photo} alt={p.fullName} className="w-16 h-16 rounded-full object-cover border-2 shadow-sm" style={{ borderColor: accentColor }} />
            )}
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 leading-none">{p.fullName || "Your Name"}</h1>
              {p.summary && (
                <p className="text-xs text-gray-500 mt-1 italic max-w-[300px]">{p.summary.slice(0, 80)}...</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4 text-[10px] text-gray-500">
            {p.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" style={{ color: accentColor }} />{p.phone}</span>}
            {p.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" style={{ color: accentColor }} />{p.email}</span>}
            {p.portfolio && <span className="flex items-center gap-1"><Globe className="w-3 h-3" style={{ color: accentColor }} />{p.portfolio}</span>}
          </div>
        </div>
        <div className="h-0.5 w-full" style={{ background: accentColor }} />
      </div>

      {/* TWO COLUMN BODY */}
      <div className="flex px-8 pb-8">
        {/* LEFT COLUMN - 60% */}
        <div className="w-[60%] pr-6 border-r border-gray-200">
          {/* Summary */}
          {p.summary && (
            <section className="mb-6 resume-section">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Profile</h2>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{p.summary}</p>
            </section>
          )}

          {/* Experience - Timeline Style */}
          {data.experience.length > 0 && (
            <section className="mb-6 resume-section">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Work Experience</h2>
              </div>
              <div className="relative pl-4 border-l-2" style={{ borderColor: lightenColor(accentColor, 0.7) }}>
                {data.experience.map((exp) => (
                  <div key={exp.id} className="mb-5 relative resume-entry">
                    {/* Timeline dot */}
                    <div className="absolute -left-[calc(1rem+5px)] top-1 w-2.5 h-2.5 rounded-full border-2 bg-white" style={{ borderColor: accentColor }} />
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">{exp.title}</h3>
                        <p className="text-xs text-gray-500">{exp.company}{exp.location ? ` — ${exp.location}` : ""}</p>
                      </div>
                      <span className="text-[9px] font-bold shrink-0 ml-2 px-2 py-0.5 rounded-full text-white" style={{ background: accentColor }}>
                        {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1">
                      {exp.bullets.filter(Boolean).map((b, i) => (
                        <li key={i} className="text-xs text-gray-600 pl-3 relative before:content-['▸'] before:absolute before:left-0 before:text-xs" style={{ "--tw-before-color": accentColor } as React.CSSProperties}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education Timeline */}
          {data.education.length > 0 && (
            <section className="mb-6 resume-section">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Education</h2>
              </div>
              <div className="relative pl-4 border-l-2" style={{ borderColor: lightenColor(accentColor, 0.7) }}>
                {data.education.map((edu) => (
                  <div key={edu.id} className="mb-4 relative resume-entry">
                    <div className="absolute -left-[calc(1rem+5px)] top-1 w-2.5 h-2.5 rounded-full border-2 bg-white" style={{ borderColor: accentColor }} />
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                        <p className="text-xs text-gray-500">{edu.institution}{edu.gpa ? ` — GPA: ${edu.gpa}` : ""}</p>
                      </div>
                      <span className="text-[9px] font-bold shrink-0 ml-2 px-2 py-0.5 rounded-full text-white" style={{ background: accentColor }}>
                        {edu.startDate} — {edu.endDate}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN - 40% */}
        <div className="w-[40%] pl-6">
          {/* Skills with visual bars */}
          {data.skills.length > 0 && (
            <section className="mb-6 resume-section">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Skills</h2>
              </div>
              {data.skills.map((cat) => (
                <div key={cat.id} className="mb-3">
                  <p className="text-[10px] font-bold text-gray-700 mb-1.5">{cat.category}</p>
                  <div className="space-y-1.5">
                    {cat.skills.map((s, idx) => (
                      <div key={s}>
                        <div className="flex justify-between text-[10px] mb-0.5">
                          <span className="text-gray-600">{s}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full" style={{ background: accentColor, width: `${Math.max(60, 95 - idx * 8)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section className="mb-6 resume-section">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
                <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Projects</h2>
              </div>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-3 resume-entry">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-gray-800">{proj.name}</h3>
                    {proj.link && <a href={proj.link} style={{ color: accentColor }}><ExternalLink className="w-2.5 h-2.5" /></a>}
                  </div>
                  {proj.description && <p className="text-[10px] text-gray-500 mt-0.5">{proj.description}</p>}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-[8px] px-1 py-0.5 rounded-full font-medium" style={{ background: lightenColor(accentColor, 0.85), color: accentColor }}>{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Contact Info */}
          <section className="resume-section">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full shrink-0" style={{ background: accentColor }} />
              <h2 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-800">Contact</h2>
            </div>
            <div className="space-y-1.5 text-[10px] text-gray-600">
              {p.location && <p>{p.location}</p>}
              {p.linkedin && <p className="break-all">{p.linkedin}</p>}
              {p.github && <p className="break-all">{p.github}</p>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
