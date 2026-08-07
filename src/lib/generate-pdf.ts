/**
 * PDF generation utility using html2pdf.js
 *
 * CORE PROBLEM: html2canvas crashes on oklch()/lab() color functions (Tailwind v4).
 * Modern browsers natively support lab()/oklch() so getComputedStyle() can return
 * these values instead of converting to rgb(). html2canvas can't parse them.
 *
 * SOLUTION: Clone, inline computed styles with color conversion, strip classes
 * and CSS custom properties, render in an isolated iframe.
 */

export interface PDFOptions {
  filename?: string;
  download?: boolean;
}

// Canvas context used to convert any CSS color (lab, oklch, etc.) → rgb()
let _colorCtx: CanvasRenderingContext2D | null = null;
function getColorCtx(): CanvasRenderingContext2D {
  if (!_colorCtx) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    _colorCtx = c.getContext("2d")!;
  }
  return _colorCtx;
}

/**
 * Convert any CSS color string to rgb()/rgba() by rendering it onto a 1×1 canvas.
 * This handles lab(), oklch(), lch(), oklab(), color(), and any future formats.
 */
function toRgb(color: string): string {
  if (!color || color === "transparent" || color === "none" || color === "initial" || color === "inherit") {
    return color;
  }
  // Already rgb/rgba/hsl/hsla — html2canvas can handle these
  if (color.startsWith("rgb") || color.startsWith("#") || color.startsWith("hsl")) {
    return color;
  }
  // Named colors are fine too
  if (!color.includes("(")) return color;

  // lab(), oklch(), lch(), oklab(), color() — convert via canvas
  try {
    const ctx = getColorCtx();
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "rgba(0,0,0,0)"; // reset
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    if (a === 0 && color !== "transparent") {
      // Canvas didn't understand the color — return as-is (shouldn't happen)
      return color;
    }
    return a < 255
      ? `rgba(${r}, ${g}, ${b}, ${(a / 255).toFixed(3)})`
      : `rgb(${r}, ${g}, ${b})`;
  } catch {
    return color;
  }
}

/**
 * Check if a CSS value contains a problematic color function
 */
function hasModernColor(val: string): boolean {
  return (
    val.includes("lab(") ||
    val.includes("oklch(") ||
    val.includes("lch(") ||
    val.includes("oklab(") ||
    val.includes("color(")
  );
}

/**
 * Sanitize a CSS value — if it contains lab()/oklch()/etc., convert to rgb()
 */
function sanitizeColorValue(val: string): string {
  if (!val || !hasModernColor(val)) return val;
  // For composite values like gradients, try converting the whole thing
  // If it's a simple color function, convert directly
  return toRgb(val);
}

/**
 * Generates a multi-page A4 PDF from the #resume-content element.
 */
export async function generateResumePDF(opts: PDFOptions = {}) {
  const { filename = "resume.pdf", download = true } = opts;

  const source = document.getElementById("resume-content");
  if (!source) throw new Error("Resume content element not found");

  // Step 1: Clone and inline computed styles with color sanitization
  const clone = source.cloneNode(true) as HTMLElement;
  clone.removeAttribute("id");

  // Yield to keep UI responsive before heavy processing
  await yieldToMain();
  inlineAllComputedStyles(source, clone);
  await yieldToMain();

  // Step 2: Strip all classes and CSS custom properties
  sanitizeTree(clone);

  // Step 3: Print-prep the clone
  Object.assign(clone.style, {
    boxShadow: "none",
    maxWidth: "100%",
    width: "100%",
    height: "auto",
    minHeight: "auto",
    overflow: "visible",
    margin: "0",
    borderRadius: "0",
  });
  resetFixedHeights(clone);

  // Step 4: Build a pristine iframe with zero Tailwind CSS
  const iframe = document.createElement("iframe");
  iframe.style.cssText = `
    position: fixed; left: -9999px; top: 0;
    width: 794px; height: 2000px;
    border: none; visibility: hidden;
  `;
  document.body.appendChild(iframe);

  try {
    const iframeDoc = iframe.contentDocument!;

    iframeDoc.open();
    iframeDoc.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    @page {
      size: A4 portrait;
      margin: 10mm 8mm;
    }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: white;
      width: 794px;
      margin: 0 auto;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .resume-section { page-break-inside: auto; break-inside: auto; }
    .resume-entry, p, li { page-break-inside: avoid !important; break-inside: avoid !important; }
    .resume-header { page-break-inside: avoid !important; break-inside: avoid !important; page-break-after: avoid !important; break-after: avoid !important; }
    h1, h2, h3 { page-break-after: avoid !important; break-after: avoid !important; page-break-inside: avoid !important; break-inside: avoid !important; }
  </style>
</head>
<body></body>
</html>`);
    iframeDoc.close();

    await waitForFonts(iframeDoc);

    // Insert fully-inlined, sanitized clone
    iframeDoc.body.appendChild(clone);
    await new Promise((r) => setTimeout(r, 200));

    // Step 5: Generate PDF
    const html2pdf = (await import("html2pdf.js")).default;

    const worker = html2pdf()
      .set({
        margin: [10, 8, 10, 8],
        filename,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
          logging: false,
          width: 794,
          windowWidth: 794,
          foreignObjectRendering: false,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: {
          mode: ["css", "legacy"],
          avoid: ["p", "li", ".resume-entry", ".resume-header", "h1", "h2", "h3"],
        },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any)
      .from(clone);

    if (download) {
      await worker.save();
    } else {
      return (await worker.outputPdf("blob")) as Blob;
    }
  } finally {
    document.body.removeChild(iframe);
  }
}

// ─────────────── Yield helper ───────────────

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

// ─────────────── Font loader ───────────────

async function waitForFonts(doc: Document) {
  try {
    if (doc.fonts && doc.fonts.ready) {
      await doc.fonts.ready;
    }
  } catch {
    // Fallback
  }
  await new Promise((r) => setTimeout(r, 300));
}

// ─────────────── Style inlining ───────────────

/** Properties that can contain color values needing lab→rgb conversion */
const COLOR_PROPS = new Set([
  "color", "background-color", "background-image", "background",
  "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
  "border-color", "outline-color", "text-decoration-color",
  "box-shadow", "text-shadow", "caret-color", "column-rule-color",
  "fill", "stroke", "flood-color", "lighting-color", "stop-color",
  "accent-color",
]);

/** Curated list of visual properties to inline */
const VISUAL_PROPS = [
  // Colors (handled with sanitization)
  "color", "background-color", "background-image", "background",
  "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
  "outline-color", "text-decoration-color", "box-shadow", "text-shadow",
  "caret-color", "accent-color",
  // Typography
  "font-family", "font-size", "font-weight", "font-style",
  "line-height", "letter-spacing", "text-align", "text-decoration",
  "text-transform", "text-indent", "word-spacing",
  // Spacing
  "padding-top", "padding-right", "padding-bottom", "padding-left",
  "margin-top", "margin-right", "margin-bottom", "margin-left",
  // Borders
  "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
  "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
  "border-top-left-radius", "border-top-right-radius",
  "border-bottom-left-radius", "border-bottom-right-radius",
  // Layout
  "display", "flex-direction", "flex-wrap", "align-items", "justify-content",
  "align-self", "align-content",
  "gap", "row-gap", "column-gap",
  "flex-grow", "flex-shrink", "flex-basis", "order",
  // Sizing
  "width", "max-width", "min-width",
  "height", "max-height", "min-height",
  // Position
  "position", "top", "left", "right", "bottom", "z-index",
  // Overflow
  "overflow", "overflow-x", "overflow-y",
  // Text
  "white-space", "word-break", "overflow-wrap",
  // Visibility
  "visibility", "opacity",
  // Lists
  "list-style-type", "list-style-position",
  // Box
  "box-sizing", "vertical-align",
  // Page breaks
  "break-inside", "page-break-inside", "break-before", "page-break-before", "break-after", "page-break-after",
  // Grid (for two-column templates)
  "grid-template-columns", "grid-template-rows", "grid-column", "grid-row",
];

function inlineAllComputedStyles(src: Element, dst: Element) {
  if (src instanceof SVGElement) return;
  if (!(dst instanceof HTMLElement)) return;

  const computed = window.getComputedStyle(src);
  const dstEl = dst;

  for (const prop of VISUAL_PROPS) {
    try {
      let val = computed.getPropertyValue(prop);
      if (!val || val === "") continue;

      // Sanitize color values: convert lab()/oklch()/etc. → rgb()
      if (COLOR_PROPS.has(prop) && hasModernColor(val)) {
        val = sanitizeColorValue(val);
      }

      dstEl.style.setProperty(prop, val);
    } catch {
      // skip
    }
  }

  // Recurse
  const srcChildren = src.children;
  const dstChildren = dst.children;
  for (let i = 0; i < srcChildren.length && i < dstChildren.length; i++) {
    inlineAllComputedStyles(srcChildren[i], dstChildren[i]);
  }
}

// ─────────────── Tree sanitization ───────────────

/**
 * Strip classes and CSS custom properties from the entire tree.
 * Prevents html2canvas from encountering lab()/oklch() in any form.
 */
function sanitizeTree(el: HTMLElement) {
  // Keep only page-break semantic classes
  const keep: string[] = [];
  for (const cls of ["resume-section", "resume-entry", "resume-header"]) {
    if (el.classList.contains(cls)) keep.push(cls);
  }
  el.removeAttribute("class");
  if (keep.length > 0) el.className = keep.join(" ");

  // Remove CSS custom properties from inline styles
  const inlineStyle = el.style;
  const propsToRemove: string[] = [];
  for (let i = 0; i < inlineStyle.length; i++) {
    const prop = inlineStyle[i];
    if (prop.startsWith("--")) {
      propsToRemove.push(prop);
    }
  }
  for (const prop of propsToRemove) {
    inlineStyle.removeProperty(prop);
  }

  // Scan remaining inline values for lab()/oklch() and convert
  for (let i = 0; i < inlineStyle.length; i++) {
    const prop = inlineStyle[i];
    const val = inlineStyle.getPropertyValue(prop);
    if (val && hasModernColor(val)) {
      const safe = sanitizeColorValue(val);
      if (safe !== val) {
        inlineStyle.setProperty(prop, safe);
      }
    }
  }

  // Recurse
  for (let i = 0; i < el.children.length; i++) {
    const child = el.children[i];
    if (child instanceof HTMLElement) sanitizeTree(child);
  }
}

// ─────────────── Height reset ───────────────

function resetFixedHeights(el: HTMLElement) {
  const minH = el.style.minHeight;
  if (minH) {
    const px = parseFloat(minH);
    if (!isNaN(px) && px > 500) el.style.minHeight = "auto";
  }
  const h = el.style.height;
  if (h) {
    const px = parseFloat(h);
    if (!isNaN(px) && px > 500) el.style.height = "auto";
  }
  if (el.style.overflow === "hidden" || el.style.overflow === "scroll") {
    el.style.overflow = "visible";
  }
  for (let i = 0; i < el.children.length; i++) {
    const child = el.children[i] as HTMLElement;
    if (child.style) resetFixedHeights(child);
  }
}
