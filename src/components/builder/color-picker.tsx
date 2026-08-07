"use client";

import { useState, useRef, useEffect, useCallback } from "react";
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
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const nativeColorInputRef = useRef<HTMLInputElement>(null);

  const [popoverPos, setPopoverPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });

  const updatePosition = useCallback(() => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const popoverWidth = 240;
      // Position dropdown below trigger, aligning right edge if close to screen edge
      let left = rect.left;
      if (left + popoverWidth > window.innerWidth - 16) {
        left = Math.max(16, window.innerWidth - popoverWidth - 16);
      }
      setPopoverPos({
        top: rect.bottom + 8,
        left,
      });
    }
  }, []);

  const handleToggle = () => {
    if (!open) {
      updatePosition();
    }
    setOpen((prev) => !prev);
  };

  // Update position on scroll/resize when open
  useEffect(() => {
    if (!open) return;
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open, updatePosition]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
    <div className="relative inline-block">
      {/* Hidden Native Input */}
      <input
        ref={nativeColorInputRef}
        type="color"
        value={safeValue}
        onChange={(e) => {
          const newColor = e.target.value;
          onChange(newColor);
          setCustomHex(newColor);
        }}
        className="sr-only opacity-0 absolute"
      />

      {/* Main Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all hover:bg-accent/80 active:scale-95 text-foreground border border-border/80 bg-background/90 shadow-sm cursor-pointer"
        title="Accent Color Picker"
      >
        <div
          className="w-4 h-4 rounded-full border border-white/50 shadow-inner shrink-0 transition-transform hover:scale-110"
          style={{ background: safeValue }}
        />
        <Palette className="w-3.5 h-3.5 text-muted-foreground" />
      </button>

      {/* Popover Dropdown positioned with FIXED coordinates to escape overflow clipping */}
      {open && (
        <div
          ref={dropdownRef}
          style={{
            position: "fixed",
            top: `${popoverPos.top}px`,
            left: `${popoverPos.left}px`,
            zIndex: 99999,
          }}
          className="bg-popover text-popover-foreground border border-border rounded-xl shadow-2xl p-3.5 w-[240px] animate-in fade-in-50 zoom-in-95"
        >
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
              Accent Color
            </p>
            <span className="text-[11px] font-mono text-muted-foreground uppercase">{safeValue}</span>
          </div>

          {/* Preset Color Grid */}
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

          {/* Custom Color Selector (Native + Text Input) */}
          <div className="flex items-center gap-2 pt-2.5 border-t border-border/40">
            {/* Native Color Picker Wheel button */}
            <button
              type="button"
              onClick={() => nativeColorInputRef.current?.click()}
              className="relative w-8 h-8 rounded-lg border border-border shrink-0 cursor-pointer overflow-hidden shadow-sm flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
              style={{ background: safeValue }}
              title="Click to open full color wheel"
            >
              <Pipette className="w-4 h-4 text-white drop-shadow mix-blend-difference" />
            </button>

            {/* Hex Text Input */}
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
