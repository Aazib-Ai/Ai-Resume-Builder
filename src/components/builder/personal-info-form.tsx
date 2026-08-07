"use client";

import { useResume } from "@/context/resume-context";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { User, Mail, Phone, MapPin, Link2, Code, Globe, Camera, X } from "lucide-react";
import { useCallback, useRef } from "react";

export function PersonalInfoForm() {
  const { resumeData, updatePersonalInfo } = useResume();
  const p = resumeData.personalInfo;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) return;

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        // Resize image to max 200x200 for performance
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxSize = 200;
          let w = img.width;
          let h = img.height;
          if (w > h) {
            if (w > maxSize) { h = (h * maxSize) / w; w = maxSize; }
          } else {
            if (h > maxSize) { w = (w * maxSize) / h; h = maxSize; }
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
          updatePersonalInfo("photo", dataUrl);
        };
        img.src = result;
      }
    };
    reader.readAsDataURL(file);
  }, [updatePersonalInfo]);

  const removePhoto = useCallback(() => {
    updatePersonalInfo("photo", "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, [updatePersonalInfo]);

  const fields = [
    { key: "fullName", label: "Full Name", icon: User, placeholder: "John Doe", type: "text" },
    { key: "email", label: "Email Address", icon: Mail, placeholder: "john@example.com", type: "email" },
    { key: "phone", label: "Phone Number", icon: Phone, placeholder: "+1 (555) 000-0000", type: "tel" },
    { key: "location", label: "Location", icon: MapPin, placeholder: "New York, NY", type: "text" },
    { key: "linkedin", label: "LinkedIn", icon: Link2, placeholder: "linkedin.com/in/johndoe", type: "url" },
    { key: "github", label: "GitHub", icon: Code, placeholder: "github.com/johndoe", type: "url" },
    { key: "portfolio", label: "Portfolio", icon: Globe, placeholder: "johndoe.dev", type: "url" },
  ];

  return (
    <div className="space-y-4">
      {/* Photo Upload */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="relative group">
          {p.photo ? (
            <div className="relative">
              <img
                src={p.photo}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover border-2 border-primary/20 shadow-sm"
              />
              <button
                onClick={removePhoto}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                title="Remove photo"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-20 h-20 rounded-full border-2 border-dashed border-border/60 bg-muted/30 flex flex-col items-center justify-center gap-1 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer"
            >
              <Camera className="w-5 h-5 text-muted-foreground/60" />
              <span className="text-[9px] text-muted-foreground/60 font-medium">Add Photo</span>
            </button>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </div>
        <div className="flex-1">
          <p className="text-xs font-medium text-muted-foreground">Profile Photo</p>
          <p className="text-[10px] text-muted-foreground/60 mt-0.5">
            Optional. JPG or PNG, max 2MB. Shows on Executive, Bold & Creative templates.
          </p>
          {p.photo && (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-[10px] text-primary font-medium mt-1 hover:underline"
            >
              Change photo
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.key} className="space-y-1.5">
              <Label htmlFor={field.key} className="text-xs font-medium text-muted-foreground">
                {field.label}
              </Label>
              <div className="relative">
                <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/60" />
                <Input
                  id={field.key}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={(p as unknown as Record<string, string>)[field.key] || ""}
                  onChange={(e) => updatePersonalInfo(field.key, e.target.value)}
                  className="pl-9 h-9 text-sm bg-muted/30 border-border/60 focus:bg-background"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="summary" className="text-xs font-medium text-muted-foreground">
          Professional Summary / Career Objective
        </Label>
        <Textarea
          id="summary"
          placeholder="A brief summary of your professional background and career goals..."
          value={p.summary}
          onChange={(e) => updatePersonalInfo("summary", e.target.value)}
          className="min-h-[80px] resize-none text-sm bg-muted/30 border-border/60 focus:bg-background"
        />
        <p className="text-[11px] text-muted-foreground/60">
          Don&apos;t worry about perfecting this — AI will enhance it for you.
        </p>
      </div>
    </div>
  );
}
