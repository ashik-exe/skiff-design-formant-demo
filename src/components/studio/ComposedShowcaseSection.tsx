import { Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ComposedShowcaseSection() {
  const [density, setDensity] = useState<"airy" | "compact">("airy");
  const [accent, setAccent] = useState<"cobalt" | "obsidian">("cobalt");
  const [yearly, setYearly] = useState(true);
  const [seats, setSeats] = useState(5);

  const perSeat = yearly ? 16 : 20;
  const total = seats * perSeat;

  return (
    <section className="border-t border-border/70 bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
              Built to compose into shipping software.
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Primitives share one optical scale and border rhythm. Toggle density or accent below
              to test a live production workspace panel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-border bg-background p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setDensity("airy")}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 transition-colors",
                  density === "airy" ? "bg-surface text-foreground" : "text-muted-foreground",
                )}
              >
                Airy
              </button>
              <button
                type="button"
                onClick={() => setDensity("compact")}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 transition-colors",
                  density === "compact" ? "bg-surface text-foreground" : "text-muted-foreground",
                )}
              >
                Compact
              </button>
            </div>

            <div className="inline-flex rounded-xl border border-border bg-background p-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => setAccent("cobalt")}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 transition-colors",
                  accent === "cobalt" ? "bg-cobalt-soft text-cobalt-deep" : "text-muted-foreground",
                )}
              >
                Cobalt
              </button>
              <button
                type="button"
                onClick={() => setAccent("obsidian")}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 transition-colors",
                  accent === "obsidian"
                    ? "bg-obsidian text-obsidian-foreground"
                    : "text-muted-foreground",
                )}
              >
                Obsidian
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-background shadow-xs">
          <div
            className={cn(
              "grid gap-8 lg:grid-cols-12 transition-all",
              density === "airy" ? "p-7 sm:p-10" : "p-5 sm:p-6",
            )}
          >
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Workspace Team Plan</h3>
                  <p className="text-sm text-muted-foreground">
                    Shared Figma kits, private registry token, and unlimited commercial deploys.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={yearly}
                  onClick={() => setYearly((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  <span>Annual billing</span>
                  <span
                    className={cn(
                      "inline-flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                      yearly
                        ? accent === "cobalt"
                          ? "bg-cobalt"
                          : "bg-obsidian"
                        : "bg-border",
                    )}
                  >
                    <span
                      className={cn(
                        "size-4 rounded-full bg-background shadow-xs transition-transform duration-200",
                        yearly ? "translate-x-4" : "translate-x-0",
                      )}
                    />
                  </span>
                </button>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-4">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-muted-foreground">Team seats</span>
                  <span className="font-mono text-foreground">{seats} members</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={seats}
                  aria-label="Workspace seats"
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="mt-3 w-full cursor-pointer accent-cobalt"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>1 seat</span>
                  <span>12 seats</span>
                  <span>25 seats</span>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {[
                  "Full React, HTML & Figma source",
                  "Unlimited client & SaaS deployments",
                  "Direct CLI & private token sync",
                  "Lifetime updates to v2 primitives",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-foreground/85">
                    <Check
                      className={cn(
                        "size-4 shrink-0",
                        accent === "cobalt" ? "text-cobalt" : "text-foreground",
                      )}
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
              <div>
                <span className="text-xs font-medium text-muted-foreground">
                  Estimated monthly total
                </span>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-tight tabular-nums text-foreground">
                    ${total}
                  </span>
                  <span className="text-sm text-muted-foreground">/ month</span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  ${perSeat} per seat · {yearly ? "20% annual discount applied" : "billed monthly"}
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <Button
                  variant={accent === "obsidian" ? "obsidian" : "default"}
                  size="lg"
                  className="w-full"
                  onClick={() =>
                    toast.success(`Interactive preview: ${seats} seats configured ($${total}/mo)`)
                  }
                >
                  Continue with {seats} {seats === 1 ? "seat" : "seats"}
                </Button>
                <p className="text-center text-[11px] text-muted-foreground">
                  Live interactive showcase — try adjusting seats, density, or accent above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}