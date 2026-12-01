import { Check, Copy, Play } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CURVES = [
  {
    id: "snappy",
    name: "Snappy",
    timing: "cubic-bezier(0.22, 1, 0.36, 1)",
    duration: 240,
    note: "Menus, focus rings, and instant feedback controls.",
    path: "M 6 66 C 24 14, 48 12, 134 12",
  },
  {
    id: "silk",
    name: "Studio Silk",
    timing: "cubic-bezier(0.16, 1, 0.3, 1)",
    duration: 420,
    note: "Drawers, segmented thumbs, and command surfaces.",
    path: "M 6 66 C 18 18, 42 12, 134 12",
  },
  {
    id: "spring",
    name: "Tactile Spring",
    timing: "cubic-bezier(0.34, 1.45, 0.64, 1)",
    duration: 380,
    note: "Switches, reaction pills, and playful micro-states.",
    path: "M 6 66 C 36 4, 72 2, 134 12",
  },
] as const;

const PILLARS = [
  {
    title: "Zero runtime weight",
    body: "Every component ships as clean React and native CSS variables—no heavy animation bundle or hidden lock-in.",
  },
  {
    title: "Calibrated tactile feel",
    body: "Press states, focus outlines, and spring curves are hand-tuned so every click feels physical and deliberate.",
  },
  {
    title: "React, HTML & Figma parity",
    body: "Inspect live code in one click, paste straight into your app, or drop the matching Figma component onto your canvas.",
  },
];

export function PhysicsLabSection() {
  const [selectedId, setSelectedId] = useState<(typeof CURVES)[number]["id"]>("spring");
  const [toggled, setToggled] = useState(false);
  const [copied, setCopied] = useState(false);

  const active = CURVES.find((c) => c.id === selectedId) ?? CURVES[0];
  const tokenText = `transition: transform ${active.duration}ms ${active.timing};`;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(tokenText);
    setCopied(true);
    toast.success(`Copied ${active.name} easing token`);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="border-t border-border/70 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              Motion you can feel, not just watch.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Each primitive in the library shares three studio-calibrated timing profiles designed
              to stay crisp at 120Hz and respect reduced-motion preferences.
            </p>
          </div>

          <div className="space-y-6 border-t border-border/80 pt-6">
            {PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-sm font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-border bg-background p-1">
                {CURVES.map((curve) => (
                  <button
                    key={curve.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(curve.id);
                      setToggled((v) => !v);
                    }}
                    className={cn(
                      "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                      curve.id === selectedId
                        ? "bg-obsidian text-obsidian-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {curve.name}
                  </button>
                ))}
              </div>

              <Button
                variant="studioOutline"
                size="sm"
                onClick={() => setToggled((prev) => !prev)}
              >
                <Play className="size-3.5" />
                Trigger curve
              </Button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-5">
              <div className="flex flex-col justify-between rounded-2xl border border-border/80 bg-background p-5 sm:col-span-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Live spring track</span>
                  <span className="font-mono">{active.duration}ms</span>
                </div>

                <div className="my-7 relative h-14 overflow-hidden rounded-2xl bg-surface p-2 border border-border/70">
                  <div
                    className="h-full w-28 rounded-xl bg-cobalt shadow-[0_10px_22px_-8px_color-mix(in_oklab,var(--cobalt)_75%,transparent)] flex items-center justify-center text-xs font-medium text-hero-foreground"
                    style={{
                      transform: toggled ? "translateX(115%)" : "translateX(0%)",
                      transition: `transform ${active.duration}ms ${active.timing}`,
                    }}
                  >
                    {active.name}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">{active.note}</p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border/80 bg-background p-5 sm:col-span-2">
                <span className="text-xs text-muted-foreground">Velocity curve</span>
                <svg
                  viewBox="0 0 140 76"
                  className="my-3 h-20 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <line
                    x1="6"
                    y1="66"
                    x2="134"
                    y2="12"
                    stroke="var(--border)"
                    strokeDasharray="3 3"
                    strokeWidth="1.5"
                  />
                  <path
                    d={active.path}
                    fill="none"
                    stroke="var(--cobalt)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="6" cy="66" r="3" fill="var(--obsidian)" />
                  <circle cx="134" cy="12" r="3" fill="var(--cobalt)" />
                </svg>
                <span className="font-mono text-[11px] text-muted-foreground truncate">
                  {active.timing}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-obsidian px-4 py-3 text-obsidian-foreground">
              <code className="font-mono text-xs">{tokenText}</code>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-hero-glass px-2.5 py-1 text-xs font-medium text-hero-foreground transition-opacity hover:opacity-90"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : "Copy CSS"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}