import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DesignCard } from "@/components/studio/DesignCard";
import { DesignInspectorDialog } from "@/components/studio/DesignInspectorDialog";
import { SiteFooter } from "@/components/studio/SiteFooter";
import { SiteHeader } from "@/components/studio/SiteHeader";
import { DESIGN_ITEMS, type DesignCategory, type DesignItem } from "@/data/designs";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | DesignCategory> = [
  "All",
  "Controls",
  "Inputs",
  "Navigation",
  "Feedback",
];

export const Route = createFileRoute("/designs")({
  head: () => ({
    meta: [
      { title: "Designs Catalogue — skiff.design" },
      {
        name: "description",
        content:
          "Explore every live interactive UI component from skiff.design. Test states directly and copy React, HTML, or CSS.",
      },
      { property: "og:title", content: "Designs Catalogue — skiff.design" },
      {
        property: "og:description",
        content:
          "Explore every live interactive UI component from skiff.design. Test states directly and copy React, HTML, or CSS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DesignsPage,
});

function DesignsPage() {
  const [category, setCategory] = useState<"All" | DesignCategory>("All");
  const [query, setQuery] = useState("");
  const [inspected, setInspected] = useState<DesignItem | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESIGN_ITEMS.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader tone="light" />

      <main className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl">
            All interactive designs
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Every component below runs live. Interact with any control, then open its inspector to
            copy React, HTML, or CSS.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors",
                  category === cat
                    ? "bg-obsidian text-obsidian-foreground"
                    : "bg-surface text-muted-foreground hover:text-foreground",
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter components..."
              aria-label="Filter components"
              className="h-9 w-full rounded-xl border border-border bg-surface pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-cobalt focus:bg-background focus:outline-hidden"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-border bg-surface p-12 text-center">
            <p className="text-sm font-medium text-foreground">No designs matched “{query}”.</p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-3 cursor-pointer text-xs font-medium text-cobalt underline underline-offset-4"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((item) => (
              <DesignCard key={item.id} item={item} onInspect={setInspected} />
            ))}
          </div>
        )}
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