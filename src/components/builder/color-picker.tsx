"use client";

import { useState, useRef, useEffect } from "react";
import { Palette, Check, Pipette } from "lucide-react";
import { normalizeHex } from "@/lib/color-utils";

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
  const safeValue = normalizeHex(value);
  const [customHex, setCustomHex] = useState(safeValue);
  const ref = useRef<HTMLDivElement>(null);
  const nativeColorInputRef = useRef<HTMLInputElement>(null);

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
    setCustomHex(safeValue);
  }, [safeValue]);

  const handleCustomInputChange = (input: string) => {
    setCustomHex(input);
    let val = input.trim();
    if (!val.startsWith("#")) {
      val = "#" + val;
    }
    if (/^#[0-9A-Fa-f]{3}$/.test(val)) {
      val = "#" + val[1] + val[1] + val[2] + val[2] + val[3] + val[3];
    }
    if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
      onChange(val.toLowerCase());
    }
  };

  return (
    <div ref={ref} className="relative inline-block">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all hover:bg-accent/70 active:scale-95 text-foreground border border-border/60 shadow-sm cursor-pointer"
        title="Change Accent Color"
      >
        <div
          className="w-4 h-4 rounded-full border border-white/40 shadow-inner shrink-0 transition-transform group-hover:scale-110"
          style={{ background: safeValue }}
        />
        <Palette className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 bg-popover/95 backdrop-blur-md border border-border/80 rounded-xl shadow-2xl p-3.5 w-[240px] animate-in fade-in-50 zoom-in-95">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Accent Color
            </p>
            <span className="text-[11px] font-mono text-muted-foreground uppercase">{safeValue}</span>
          </div>

          {/* Preset Grid */}
          <div className="grid grid-cols-6 gap-1.5 mb-3.5">
            {PRESETS.map((preset) => {
              const isSelected = safeValue.toLowerCase() === preset.hex.toLowerCase();
              return (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => {
                    onChange(preset.hex);
                    setCustomHex(preset.hex);
                  }}
                  title={preset.name}
                  className={`relative w-7 h-7 rounded-lg border flex items-center justify-center transition-all hover:scale-110 cursor-pointer ${
                    isSelected
                      ? "border-foreground ring-2 ring-primary/40 shadow-md scale-105"
                      : "border-transparent hover:border-border"
                  }`}
                  style={{ background: preset.hex }}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-white drop-shadow-md" />}
                </button>
              );
            })}
          </div>

          {/* Custom Color Selector */}
          <div className="flex items-center gap-2 pt-2 border-t border-border/40">
            {/* Native HTML Color Input trigger wrapper */}
            <div
              className="relative w-8 h-8 rounded-lg border border-border shrink-0 cursor-pointer overflow-hidden shadow-sm flex items-center justify-center group"
              style={{ background: safeValue }}
              title="Click to open color picker wheel"
            >
              <input
                ref={nativeColorInputRef}
                type="color"
                value={safeValue}
                onChange={(e) => {
                  const newColor = e.target.value;
                  onChange(newColor);
                  setCustomHex(newColor);
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Pipette className="w-4 h-4 text-white drop-shadow mix-blend-difference group-hover:scale-110 transition-transform" />
            </div>

            {/* Text Input */}
            <input
              type="text"
              value={customHex}
              onChange={(e) => handleCustomInputChange(e.target.value)}
              placeholder="#7c3aed"
              className="flex-1 px-2.5 py-1.5 text-xs rounded-md border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono text-foreground"
              maxLength={7}
            />
          </div>
        </div>
      )}
    </div>
  );
}
