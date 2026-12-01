import { useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Menu, Search, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { DESIGN_ITEMS, type DesignItem } from "@/data/designs";
import { DesignInspectorDialog } from "./DesignInspectorDialog";

export function CommandDock() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [inspected, setInspected] = useState<DesignItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
        return;
      }
      if (e.key === "/" && !isEditing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open design search command palette"
          className="dock-surface pointer-events-auto inline-flex h-11 cursor-pointer items-center gap-3 rounded-2xl px-4 text-sm text-dock-foreground transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Menu className="size-4 text-dock-muted" />
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-dock-muted">
            <Search className="size-3.5" />
            <span>Search</span>
          </span>
          <kbd className="inline-flex size-5 items-center justify-center rounded-md border border-hero-foreground/15 bg-hero-glass font-mono text-[11px] text-dock-foreground">
            /
          </kbd>
        </button>
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search designs, pages, or actions..." />
        <CommandList>
          <CommandEmpty>No matching designs found.</CommandEmpty>

          <CommandGroup heading="Interactive designs">
            {DESIGN_ITEMS.map((item) => (
              <CommandItem
                key={item.id}
                value={`${item.name} ${item.category} ${item.summary}`}
                onSelect={() => {
                  setOpen(false);
                  setInspected(item);
                }}
              >
                <Code2 className="mr-2 size-4 text-cobalt" />
                <span className="font-medium">{item.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">{item.category}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <CommandGroup heading="Pages & quick actions">
            <CommandItem
              onSelect={() => {
                setOpen(false);
                void navigate({ to: "/designs" });
              }}
            >
              <ArrowUpRight className="mr-2 size-4 text-muted-foreground" />
              Browse all designs
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                void navigate({ to: "/pricing" });
              }}
            >
              <ArrowUpRight className="mr-2 size-4 text-muted-foreground" />
              Studio Pricing
            </CommandItem>
            <CommandItem
              onSelect={() => {
                setOpen(false);
                void navigate({ to: "/licence" });
              }}
            >
              <ArrowUpRight className="mr-2 size-4 text-muted-foreground" />
              Commercial Licence
            </CommandItem>
            <CommandItem
              onSelect={async () => {
                setOpen(false);
                await navigator.clipboard?.writeText("npx skiff-ui@latest add");
                toast.success("Copied CLI command");
              }}
            >
              <Terminal className="mr-2 size-4 text-cobalt" />
              Copy CLI command (npx skiff-ui@latest add)
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>

      <DesignInspectorDialog
        item={inspected}
        open={inspected !== null}
        onOpenChange={(next) => {
          if (!next) setInspected(null);
        }}
      />
    </>
  );
}