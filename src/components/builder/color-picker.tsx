"use client";

import { useState, useRef, useEffect } from "react";
import { Palette } from "lucide-react";

const PRESETS = [
  { name: "Violet", hex: "#7c3aed" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Cyan", hex: "#0891b2" },
  { name: "Teal", hex: "#0d9488" },
  { name: "Emerald", hex: "#059669" },
  { name: "Rose", hex: "#e11d48" },
  { name: "Pink", hex: "#db2777" },
  { name: "Orange", hex: "#ea580c" },
  { name: "Amber", hex: "#d97706" },
  { name: "Slate", hex: "#475569" },
  { name: "Charcoal", hex: "#1e293b" },
];

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [customHex, setCustomHex] = useState(value);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  useEffect(() => {
    setCustomHex(value);
  }, [value]);

  const handleCustomChange = (hex: string) => {
    setCustomHex(hex);
    if (/^#[0-9A-Fa-f]{6}$/.test(hex)) {
      onChange(hex);
    }
  };

  return (
    <div ref={ref} className="relative">
      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all hover:bg-accent/50 text-muted-foreground hover:text-foreground border border-border/50"
        title="Accent Color"
      >
        <div
          className="w-3.5 h-3.5 rounded-full border border-white/30 shadow-sm"
          style={{ background: value }}
        />
        <Palette className="w-3.5 h-3.5" />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 bg-popover border border-border rounded-xl shadow-xl p-3 w-[220px] animate-scale-in">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
            Accent Color
          </p>

          {/* Preset Grid */}
          <div className="grid grid-cols-6 gap-1.5 mb-3">
            {PRESETS.map((preset) => (
              <button
                key={preset.hex}
                onClick={() => {
                  onChange(preset.hex);
                  setCustomHex(preset.hex);
                }}
                title={preset.name}
                className={`w-7 h-7 rounded-lg border-2 transition-all hover:scale-110 ${
                  value === preset.hex
                    ? "border-foreground shadow-md scale-110"
                    : "border-transparent hover:border-border"
                }`}
                style={{ background: preset.hex }}
              />
            ))}
          </div>

          {/* Custom Hex */}
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg border border-border shrink-0"
              style={{ background: /^#[0-9A-Fa-f]{6}$/.test(customHex) ? customHex : value }}
            />
            <input
              type="text"
              value={customHex}
              onChange={(e) => handleCustomChange(e.target.value)}
              placeholder="#7c3aed"
              className="flex-1 px-2 py-1 text-xs rounded-md border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary/30 font-mono"
              maxLength={7}
            />
          </div>
        </div>
      )}
    </div>
  );
}
