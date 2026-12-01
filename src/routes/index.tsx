import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { ComposedShowcaseSection } from "@/components/studio/ComposedShowcaseSection";
import { DesignCard } from "@/components/studio/DesignCard";
import { DesignInspectorDialog } from "@/components/studio/DesignInspectorDialog";
import { HalftoneHero } from "@/components/studio/HalftoneHero";
import { McpWaitlistSection } from "@/components/studio/McpWaitlistSection";
import { PhysicsLabSection } from "@/components/studio/PhysicsLabSection";
import { SiteFooter } from "@/components/studio/SiteFooter";
import { Button } from "@/components/ui/button";
import { DESIGN_ITEMS, type DesignItem } from "@/data/designs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "skiff.design — Good designs. Yours to ship." },
      {
        name: "description",
        content:
          "Tactile interactive UI components and halftone canvas designs ready to try and copy in React, HTML, and Figma.",
      },
      { property: "og:title", content: "skiff.design — Good designs. Yours to ship." },
      {
        property: "og:description",
        content:
          "Tactile interactive UI components and halftone canvas designs ready to try and copy in React, HTML, and Figma.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [inspected, setInspected] = useState<DesignItem | null>(null);

  const scrollToMcp = () => {
    document.getElementById("mcp")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HalftoneHero onMcpClick={scrollToMcp} />

      <main>
        <section className="mx-auto max-w-6xl px-5 pt-4 pb-20 sm:px-8 sm:pb-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground">
                Designs
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Open one, try it, copy the code. No account needed.
              </p>
            </div>

            <Button asChild variant="studioOutline" size="default">
              <Link to="/designs">Browse all designs</Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {DESIGN_ITEMS.map((item) => (
              <DesignCard key={item.id} item={item} onInspect={setInspected} />
            ))}
          </div>
        </section>

        <PhysicsLabSection />
        <ComposedShowcaseSection />
        <McpWaitlistSection />

        <section className="border-t border-border/70 bg-surface py-16 sm:py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                Start free. Unlock the full studio pass once.
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Core primitives are MIT-licensed forever. One-time Studio Pass includes all blocks
                and Figma kits.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="obsidian" size="lg">
                <Link to="/pricing">
                  View launch pricing
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="studioOutline" size="lg">
                <Link to="/licence">Read licence</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <DesignInspectorDialog
        item={inspected}
        open={inspected !== null}
        onOpenChange={(open) => {
          if (!open) setInspected(null);
        }}
      />
    </div>
  );
}
