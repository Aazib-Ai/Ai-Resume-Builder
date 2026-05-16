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

function getContrastColor(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#1a1a1a" : "#ffffff";
}

function lightenColor(hex: string, amount: number) {
  const { r, g, b } = hexToRgb(hex);
  const lr = Math.min(255, r + (255 - r) * amount);
  const lg = Math.min(255, g + (255 - g) * amount);
  const lb = Math.min(255, b + (255 - b) * amount);
  return `rgb(${Math.round(lr)}, ${Math.round(lg)}, ${Math.round(lb)})`;
}

export function ExecutiveTemplate({ data, accentColor = "#7c3aed" }: TemplateProps) {
  const p = data.personalInfo;
  const textColor = getContrastColor(accentColor);
  const lightAccent = lightenColor(accentColor, 0.92);

  return (
    <div
      id="resume-content"
      className="bg-white text-gray-900 w-full max-w-[210mm] mx-auto shadow-2xl"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="flex">
        {/* LEFT SIDEBAR */}
        <div
          className="w-[35%] shrink-0 p-7 flex flex-col"
          style={{ background: lightAccent }}
        >
          {/* Photo & Name */}
          <div className="mb-6 resume-header">
            {p.photo && (
              <img src={p.photo} alt={p.fullName} className="w-24 h-24 rounded-full mx-auto mb-3 border-3 object-cover shadow-sm" style={{ borderColor: accentColor }} />
            )}
            <h1 className="text-2xl font-bold text-gray-900 leading-tight tracking-tight">
              {p.fullName || "Your Name"}
            </h1>
            <div
              className="w-12 h-1 rounded-full mt-2"
              style={{ background: accentColor }}
            />
          </div>

          {/* Contact */}
          <div className="mb-6">
            <h2
              className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
              style={{ color: accentColor }}
            >
              Contact
            </h2>
            <div className="space-y-2">
              {p.phone && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Phone className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span>{p.phone}</span>
                </div>
              )}
              {p.email && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Mail className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span className="break-all">{p.email}</span>
                </div>
              )}
              {p.location && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <MapPin className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span>{p.location}</span>
                </div>
              )}
              {p.linkedin && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Link2 className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span className="break-all">{p.linkedin}</span>
                </div>
              )}
              {p.github && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Code className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span className="break-all">{p.github}</span>
                </div>
              )}
              {p.portfolio && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Globe className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                  <span className="break-all">{p.portfolio}</span>
                </div>
              )}
            </div>
          </div>

          {/* Professional Overview */}
          {p.summary && (
            <div className="mb-6 resume-section">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
                style={{ color: accentColor }}
              >
                Professional Overview
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">{p.summary}</p>
            </div>
          )}

          {/* Education on Sidebar */}
          {data.education.length > 0 && (
            <div className="mb-6 resume-section">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
                style={{ color: accentColor }}
              >
                Education
              </h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 resume-entry">
                  <h3 className="text-xs font-bold text-gray-800">{edu.degree}</h3>
                  <p className="text-xs text-gray-600">{edu.field}</p>
                  <p className="text-xs text-gray-500">{edu.institution}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    {edu.startDate} — {edu.endDate}
                    {edu.gpa ? ` • GPA: ${edu.gpa}` : ""}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Skills on Sidebar */}
          {data.skills.length > 0 && (
            <div className="resume-section">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
                style={{ color: accentColor }}
              >
                Core Skills
              </h2>
              {data.skills.map((cat) => (
                <div key={cat.id} className="mb-2">
                  <p className="text-[10px] font-semibold text-gray-700 mb-1">{cat.category}</p>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s) => (
                      <span
                        key={s}
                        className="text-[9px] px-1.5 py-0.5 rounded-sm font-medium"
                        style={{
                          background: lightenColor(accentColor, 0.85),
                          color: accentColor,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex-1 p-7">
          {/* Professional Experience */}
          {data.experience.length > 0 && (
            <section className="mb-6 resume-section">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 pb-2 border-b"
                style={{ color: accentColor, borderColor: accentColor }}
              >
                Professional Experience
              </h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-5 resume-entry">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-xs text-gray-500">
                        {exp.company}
                        {exp.location ? ` — ${exp.location}` : ""}
                      </p>
                    </div>
                    <span className="text-[10px] text-gray-400 shrink-0 ml-3 mt-0.5">
                      {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.filter(Boolean).map((b, i) => (
                      <li
                        key={i}
                        className="text-xs text-gray-600 pl-3 relative before:content-['•'] before:absolute before:left-0"
                        style={{ "--tw-before-color": accentColor } as React.CSSProperties}
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section className="mb-6 resume-section">
              <h2
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 pb-2 border-b"
                style={{ color: accentColor, borderColor: accentColor }}
              >
                Projects
              </h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4 resume-entry">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-gray-900">{proj.name}</h3>
                    {proj.link && (
                      <a href={proj.link} style={{ color: accentColor }}>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  {proj.description && (
                    <p className="text-xs text-gray-600 mt-1">{proj.description}</p>
                  )}
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {proj.technologies.map((t) => (
                        <span
                          key={t}
                          className="text-[9px] px-1.5 py-0.5 rounded-sm font-medium"
                          style={{
                            background: lightenColor(accentColor, 0.92),
                            color: accentColor,
                          }}
                        >
                          {t}
                        </span>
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
