import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SiteFooter } from "@/components/studio/SiteFooter";
import { SiteHeader } from "@/components/studio/SiteHeader";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — skiff.design" },
      {
        name: "description",
        content:
          "Start free with MIT-licensed core primitives, or unlock the full skiff.design Studio Pass with a single one-time payment.",
      },
      { property: "og:title", content: "Pricing — skiff.design" },
      {
        property: "og:description",
        content:
          "Start free with MIT-licensed core primitives, or unlock the full skiff.design Studio Pass with a single one-time payment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [scope, setScope] = useState<"solo" | "team">("solo");

  const studioPrice = scope === "solo" ? 129 : 349;
  const seatSummary = scope === "solo" ? "1 designer or engineer" : "Up to 10 team members";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader tone="light" />

      <main className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
              Pay once. Ship forever.
            </h1>
            <p className="mt-3 text-base text-muted-foreground">
              No recurring seat subscriptions. Start free with core primitives or grab the complete
              studio catalogue.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-border bg-surface p-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setScope("solo")}
              className={cn(
                "cursor-pointer rounded-lg px-4 py-1.5 transition-colors",
                scope === "solo"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground",
              )}
            >
              Solo
            </button>
            <button
              type="button"
              onClick={() => setScope("team")}
              className={cn(
                "cursor-pointer rounded-lg px-4 py-1.5 transition-colors",
                scope === "team"
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground",
              )}
            >
              Team (10 seats)
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Free Core</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Essential interactive controls and the Halftone Tide canvas.
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight text-foreground">$0</span>
                <span className="text-sm text-muted-foreground">forever</span>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-foreground/85">
                {[
                  "6 flagship interactive primitives",
                  "Halftone Tide interactive hero canvas",
                  "Copy-ready React, HTML & CSS code",
                  "MIT licence for commercial projects",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Check className="size-4 text-cobalt" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Button asChild variant="studioOutline" size="lg" className="w-full">
                <Link to="/designs">Browse free designs</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-cobalt/35 bg-background p-8 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-foreground">Studio All-Access</h2>
                <span className="rounded-full bg-cobalt-soft px-2.5 py-0.5 text-[11px] font-semibold text-cobalt-deep">
                  One-time
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{seatSummary}</p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tracking-tight tabular-nums text-foreground">
                  ${studioPrice}
                </span>
                <span className="text-sm text-muted-foreground">one-time USD</span>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-foreground/85">
                {[
                  "Every primitive, composed block & canvas shader",
                  "Complete Figma component library with variables",
                  "Private CLI registry & upcoming @skiff/mcp access",
                  "Unlimited commercial SaaS & client deployments",
                  "All future v1 & v2 component releases included",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2.5">
                    <Check className="size-4 text-cobalt" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <Button
                variant="obsidian"
                size="lg"
                className="w-full"
                onClick={() =>
                  toast.info(
                    `Checkout preview: Studio ${scope === "solo" ? "Solo" : "Team"} Pass ($${studioPrice}) — payments are not connected yet.`,
                  )
                }
              >
                Get Studio Pass — ${studioPrice}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Covered by our{" "}
                <Link to="/licence" className="text-foreground underline underline-offset-4">
                  commercial licence
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}