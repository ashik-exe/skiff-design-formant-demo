import { Check, Copy, Star, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { DesignItem } from "@/data/designs";
import { cn } from "@/lib/utils";

function ObsidianPressDemo() {
  const [pos, setPos] = useState({ x: 50, y: 35 });
  const [clicks, setClicks] = useState(0);

  return (
    <button
      type="button"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
          y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
        });
      }}
      onClick={() => setClicks((c) => c + 1)}
      className="btn-obsidian-surface relative cursor-pointer overflow-hidden rounded-xl px-6 py-2.5 text-sm font-medium text-obsidian-foreground transition-transform duration-150 hover:scale-[1.02] active:scale-[0.96]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
        style={{
          background: `radial-gradient(92px circle at ${pos.x}% ${pos.y}%, oklch(1 0 0 / 22%), transparent 65%)`,
        }}
      />
      <span className="relative z-10">{clicks > 0 ? `Continued (${clicks})` : "Continue"}</span>
    </button>
  );
}

function CobaltSwitchDemo() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex flex-col items-center gap-2.5">
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label="Toggle studio cobalt switch"
        onClick={() => setEnabled((prev) => !prev)}
        className={cn(
          "relative h-9 w-16 cursor-pointer rounded-full p-1 transition-all duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cobalt",
          enabled
            ? "bg-cobalt shadow-[0_8px_24px_-4px_color-mix(in_oklab,var(--cobalt)_65%,transparent)]"
            : "bg-border shadow-inner",
        )}
      >
        <span
          className={cn(
            "block size-7 rounded-full bg-background shadow-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.45,0.64,1)]",
            enabled ? "translate-x-7" : "translate-x-0",
          )}
        />
      </button>
      <span className="font-mono text-[11px] text-muted-foreground">
        {enabled ? "Active" : "Muted"}
      </span>
    </div>
  );
}

function ClearableEmailDemo() {
  const [email, setEmail] = useState("maya@skiff.design");
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div className="w-full max-w-[232px] text-left">
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-[11px] font-medium text-muted-foreground">Email</label>
        {email.length > 0 && (
          <span
            className={cn(
              "text-[10px] font-medium",
              isValid ? "text-cobalt" : "text-destructive",
            )}
          >
            {isValid ? "Valid" : "Check format"}
          </span>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@studio.com"
          aria-label="Demo email input"
          className="w-full rounded-xl border border-border bg-background py-2 pr-8 pl-3 text-xs text-foreground shadow-xs transition-all focus:border-cobalt focus:outline-hidden focus:ring-2 focus:ring-cobalt/15"
        />
        {email.length > 0 && (
          <button
            type="button"
            aria-label="Clear email"
            onClick={() => setEmail("")}
            className="absolute right-2 inline-flex size-5 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <X className="size-3" />
          </button>
        )}
      </div>
    </div>
  );
}

function BillingSegmentDemo() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        role="tablist"
        aria-label="Billing interval"
        className="relative inline-grid grid-cols-2 rounded-xl border border-border/80 bg-border/55 p-1 text-xs font-medium"
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-background shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            cycle === "yearly" ? "translate-x-full" : "translate-x-0",
          )}
        />
        <button
          type="button"
          role="tab"
          aria-selected={cycle === "monthly"}
          onClick={() => setCycle("monthly")}
          className={cn(
            "relative z-10 cursor-pointer px-4 py-1.5 transition-colors",
            cycle === "monthly" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Monthly
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={cycle === "yearly"}
          onClick={() => setCycle("yearly")}
          className={cn(
            "relative z-10 cursor-pointer px-4 py-1.5 transition-colors",
            cycle === "yearly" ? "text-foreground" : "text-muted-foreground",
          )}
        >
          Yearly
        </button>
      </div>
      <span className="font-mono text-[11px] text-muted-foreground">
        {cycle === "yearly" ? "$19/mo · save 20%" : "$24/mo · billed monthly"}
      </span>
    </div>
  );
}

function MorphCopyDemo() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard?.writeText("npx skiff-ui add");
    setCopied(true);
    toast.success("Copied command");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 active:scale-[0.97]",
        copied
          ? "border-cobalt/40 bg-cobalt-soft text-cobalt-deep"
          : "border-border bg-background text-foreground shadow-xs hover:border-foreground/25",
      )}
    >
      <span>{copied ? "Copied to clipboard" : "npx skiff-ui add"}</span>
      {copied ? (
        <Check className="size-3.5 text-cobalt" />
      ) : (
        <Copy className="size-3.5 text-muted-foreground" />
      )}
    </button>
  );
}

function PrecisionScrubberDemo() {
  const [value, setValue] = useState(64);

  return (
    <div className="w-full max-w-[216px] space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-muted-foreground">Dither pitch</span>
        <span className="rounded-md bg-background px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-foreground shadow-xs border border-border/70">
          {value}%
        </span>
      </div>
      <div className="relative flex items-center">
        <div className="h-2 w-full overflow-hidden rounded-full bg-border/80">
          <div
            className="h-full rounded-full bg-cobalt transition-[width] duration-75"
            style={{ width: `${value}%` }}
          />
        </div>
        <input
          type="range"
          min={8}
          max={100}
          value={value}
          aria-label="Adjust dither pitch"
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="flex justify-between px-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
          <span key={tick} className="h-1.5 w-px bg-border" />
        ))}
      </div>
    </div>
  );
}

function PulseStatusDemo() {
  const states = [
    { label: "Live", dot: "bg-status-live", ring: "bg-status-live" },
    { label: "Staging", dot: "bg-status-staging", ring: "bg-status-staging" },
    { label: "Paused", dot: "bg-muted-foreground", ring: "" },
  ] as const;
  const [index, setIndex] = useState(0);
  const current = states[index] ?? states[0];

  return (
    <button
      type="button"
      onClick={() => setIndex((prev) => (prev + 1) % states.length)}
      className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground shadow-xs transition-all hover:border-foreground/25 active:scale-[0.97]"
    >
      <span className="relative flex size-2.5 items-center justify-center">
        {current.ring && (
          <span
            className={cn("animate-pulse-ring absolute inset-0 rounded-full", current.ring)}
          />
        )}
        <span className={cn("relative size-2 rounded-full", current.dot)} />
      </span>
      <span>Edge · {current.label}</span>
    </button>
  );
}

function RollingStarDemo() {
  const [starred, setStarred] = useState(false);
  const count = starred ? 1249 : 1248;

  return (
    <button
      type="button"
      onClick={() => setStarred((s) => !s)}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2 text-xs font-medium transition-all duration-200 active:scale-[0.96]",
        starred
          ? "border-cobalt/35 bg-cobalt-soft text-cobalt-deep shadow-xs"
          : "border-border bg-background text-foreground shadow-xs hover:border-foreground/25",
      )}
    >
      <Star
        className={cn(
          "size-3.5 transition-transform duration-300",
          starred ? "scale-110 fill-cobalt text-cobalt" : "text-muted-foreground",
        )}
      />
      <span>{starred ? "Starred" : "Star"}</span>
      <span className="border-l border-border/80 pl-2 font-mono tabular-nums text-muted-foreground">
        {count.toLocaleString()}
      </span>
    </button>
  );
}

export function DesignDemoStage({ id }: { id: DesignItem["id"] }) {
  switch (id) {
    case "obsidian-press":
      return <ObsidianPressDemo />;
    case "cobalt-switch":
      return <CobaltSwitchDemo />;
    case "clearable-email":
      return <ClearableEmailDemo />;
    case "billing-segment":
      return <BillingSegmentDemo />;
    case "morph-copy":
      return <MorphCopyDemo />;
    case "precision-scrubber":
      return <PrecisionScrubberDemo />;
    case "pulse-status":
      return <PulseStatusDemo />;
    case "rolling-star":
      return <RollingStarDemo />;
  }
}