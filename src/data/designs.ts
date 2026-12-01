export type DesignCategory = "Controls" | "Inputs" | "Navigation" | "Feedback";

export interface DesignItem {
  id:
    | "obsidian-press"
    | "cobalt-switch"
    | "clearable-email"
    | "billing-segment"
    | "morph-copy"
    | "precision-scrubber"
    | "pulse-status"
    | "rolling-star";
  name: string;
  category: DesignCategory;
  summary: string;
  tier: "Free" | "Studio";
  reactCode: string;
  htmlCode: string;
  cssCode: string;
}

export const DESIGN_ITEMS: DesignItem[] = [
  {
    id: "obsidian-press",
    name: "Obsidian Press",
    category: "Controls",
    summary: "Sculpted dark action button with magnetic pointer sheen and crisp spring press.",
    tier: "Free",
    reactCode: `import { useState } from "react";

export function ObsidianPress({ label = "Continue" }: { label?: string }) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <button
      type="button"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      style={{
        backgroundImage: \`radial-gradient(120px circle at \${pos.x}% \${pos.y}%, rgba(255,255,255,0.16), transparent 60%)\`,
      }}
      className="btn-obsidian-surface rounded-xl px-6 py-2.5 text-sm font-medium text-obsidian-foreground transition-transform active:scale-[0.97]"
    >
      {label}
    </button>
  );
}`,
    htmlCode: `<button class="skiff-obsidian-btn" type="button">Continue</button>`,
    cssCode: `.skiff-obsidian-btn {
  padding: 0.625rem 1.5rem;
  border-radius: 0.75rem;
  color: #fcfcfd;
  background: linear-gradient(180deg, #2d3039 0%, #15171d 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 10px 22px -10px rgba(15,20,40,0.55);
  border: 1px solid rgba(255,255,255,0.12);
  transition: transform 140ms cubic-bezier(0.22, 1, 0.36, 1);
}
.skiff-obsidian-btn:active { transform: scale(0.97); }`,
  },
  {
    id: "cobalt-switch",
    name: "Cobalt Switch",
    category: "Controls",
    summary: "Spring-loaded toggle with luminous electric cobalt halo and tactile thumb stretch.",
    tier: "Free",
    reactCode: `import { useState } from "react";

export function CobaltSwitch() {
  const [on, setOn] = useState(true);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setOn((v) => !v)}
      className={\`relative h-8 w-14 rounded-full p-1 transition-all duration-300 \${
        on ? "bg-cobalt shadow-[0_6px_18px_-3px_var(--cobalt)]" : "bg-border"
      }\`}
    >
      <span
        className={\`block size-6 rounded-full bg-background shadow-sm transition-transform duration-300 \${
          on ? "translate-x-6" : "translate-x-0"
        }\`}
      />
    </button>
  );
}`,
    htmlCode: `<button class="skiff-switch" role="switch" aria-checked="true">
  <span class="skiff-switch-thumb"></span>
</button>`,
    cssCode: `.skiff-switch {
  width: 56px; height: 32px; padding: 4px; border-radius: 999px;
  background: #2355f6; box-shadow: 0 8px 20px -4px rgba(35,85,246,0.55);
  transition: background 240ms ease, box-shadow 240ms ease;
}
.skiff-switch-thumb {
  display: block; width: 24px; height: 24px; border-radius: 999px; background: #fff;
  transition: transform 300ms cubic-bezier(0.34, 1.45, 0.64, 1);
}`,
  },
  {
    id: "clearable-email",
    name: "Clearable Field",
    category: "Inputs",
    summary: "Crisp floating-label email input with instant clear control and live validity indicator.",
    tier: "Free",
    reactCode: `import { X } from "lucide-react";
import { useState } from "react";

export function ClearableEmail() {
  const [value, setValue] = useState("maya@skiff.design");
  return (
    <div className="w-60">
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Email</label>
      <div className="relative flex items-center">
        <input
          type="email"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full rounded-xl border border-border bg-background py-2 pr-9 pl-3 text-sm focus:border-cobalt focus:outline-hidden"
        />
        {value && (
          <button type="button" onClick={() => setValue("")} className="absolute right-2.5 text-muted-foreground hover:text-foreground">
            <X className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}`,
    htmlCode: `<label class="skiff-field-label">Email</label>
<div class="skiff-field-wrap">
  <input type="email" value="maya@skiff.design" />
  <button type="button" aria-label="Clear">×</button>
</div>`,
    cssCode: `.skiff-field-wrap {
  display: flex; align-items: center; border-radius: 12px;
  border: 1px solid #e2e5ec; background: #fff; padding: 0 10px;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}
.skiff-field-wrap:focus-within {
  border-color: #2355f6; box-shadow: 0 0 0 3px rgba(35,85,246,0.14);
}`,
  },
  {
    id: "billing-segment",
    name: "Sliding Segment",
    category: "Navigation",
    summary: "Two-state pill switcher with physics-gliding white thumb and subtle savings readout.",
    tier: "Free",
    reactCode: `import { useState } from "react";

export function BillingSegment() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");
  return (
    <div className="relative inline-grid grid-cols-2 rounded-xl bg-border/65 p-1 text-xs font-medium">
      <span
        className={\`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-background shadow-xs transition-transform duration-300 \${
          cycle === "yearly" ? "translate-x-full" : "translate-x-0"
        }\`}
      />
      <button type="button" onClick={() => setCycle("monthly")} className="relative z-10 px-4 py-1.5">
        Monthly
      </button>
      <button type="button" onClick={() => setCycle("yearly")} className="relative z-10 px-4 py-1.5">
        Yearly
      </button>
    </div>
  );
}`,
    htmlCode: `<div class="skiff-segment" role="tablist">
  <button role="tab" aria-selected="true">Monthly</button>
  <button role="tab" aria-selected="false">Yearly</button>
</div>`,
    cssCode: `.skiff-segment {
  position: relative; display: inline-grid; grid-template-columns: 1fr 1fr;
  padding: 4px; border-radius: 12px; background: #eceff5;
}
.skiff-segment button[aria-selected="true"] {
  background: #fff; border-radius: 9px; box-shadow: 0 2px 6px rgba(15,20,40,0.08);
}`,
  },
  {
    id: "morph-copy",
    name: "Morph Copy Pill",
    category: "Feedback",
    summary: "CLI command pill that cleanly morphs its icon and status into a cobalt confirmation.",
    tier: "Free",
    reactCode: `import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function MorphCopyPill() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText("npx skiff-ui add");
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 font-mono text-xs shadow-xs transition-colors hover:border-cobalt/40"
    >
      <span>{copied ? "Copied to clipboard" : "npx skiff-ui add"}</span>
      {copied ? <Check className="size-3.5 text-cobalt" /> : <Copy className="size-3.5 text-muted-foreground" />}
    </button>
  );
}`,
    htmlCode: `<button class="skiff-copy-pill" type="button">
  <code>npx skiff-ui add</code>
</button>`,
    cssCode: `.skiff-copy-pill {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 8px 16px; border-radius: 999px; border: 1px solid #e2e5ec;
  background: #fff; font-family: "IBM Plex Mono", monospace; font-size: 12px;
}`,
  },
  {
    id: "precision-scrubber",
    name: "Tactile Scrubber",
    category: "Inputs",
    summary: "Precision numeric bar with micro-tick markers and smooth pointer drag scrubbing.",
    tier: "Studio",
    reactCode: `import { useState } from "react";

export function PrecisionScrubber() {
  const [val, setVal] = useState(64);
  return (
    <div className="w-56 space-y-2">
      <div className="flex items-center justify-between text-xs font-medium">
        <span className="text-muted-foreground">Blur radius</span>
        <span className="font-mono tabular-nums text-foreground">{val}px</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className="w-full accent-cobalt"
      />
    </div>
  );
}`,
    htmlCode: `<div class="skiff-scrubber">
  <span>Blur radius</span><output>64px</output>
  <input type="range" min="0" max="100" value="64" />
</div>`,
    cssCode: `.skiff-scrubber input[type="range"] {
  width: 100%; accent-color: #2355f6; cursor: ew-resize;
}`,
  },
  {
    id: "pulse-status",
    name: "Pulse Status",
    category: "Feedback",
    summary: "Interactive deployment state pill cycling between Live, Staging, and Paused rings.",
    tier: "Free",
    reactCode: `import { useState } from "react";

const STATES = ["Live", "Staging", "Paused"] as const;

export function PulseStatus() {
  const [idx, setIdx] = useState(0);
  const state = STATES[idx] ?? "Live";
  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % STATES.length)}
      className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium shadow-xs"
    >
      <span className="size-2 rounded-full bg-status-live" />
      <span>Production · {state}</span>
    </button>
  );
}`,
    htmlCode: `<span class="skiff-status"><i class="dot"></i>Production · Live</span>`,
    cssCode: `.skiff-status {
  display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px;
  border-radius: 999px; border: 1px solid #e2e5ec; background: #fff; font-size: 12px;
}`,
  },
  {
    id: "rolling-star",
    name: "Rolling Star",
    category: "Controls",
    summary: "Compact upvote & bookmark pill with tactile counter roll and cobalt active glow.",
    tier: "Studio",
    reactCode: `import { Star } from "lucide-react";
import { useState } from "react";

export function RollingStar() {
  const [starred, setStarred] = useState(false);
  const count = starred ? 1249 : 1248;
  return (
    <button
      type="button"
      onClick={() => setStarred((s) => !s)}
      className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-xs font-medium shadow-xs"
    >
      <Star className={starred ? "size-3.5 fill-cobalt text-cobalt" : "size-3.5 text-muted-foreground"} />
      <span>Star</span>
      <span className="font-mono tabular-nums text-muted-foreground">{count.toLocaleString()}</span>
    </button>
  );
}`,
    htmlCode: `<button class="skiff-star-btn" type="button">★ Star <span>1,248</span></button>`,
    cssCode: `.skiff-star-btn {
  display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px;
  border-radius: 12px; border: 1px solid #e2e5ec; background: #fff;
}`,
  },
];