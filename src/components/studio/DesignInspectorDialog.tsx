import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DesignItem } from "@/data/designs";
import { cn } from "@/lib/utils";
import { DesignDemoStage } from "./DesignDemos";

export function DesignInspectorDialog({
  item,
  open,
  onOpenChange,
}: {
  item: DesignItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [tab, setTab] = useState<"react" | "html" | "css">("react");
  const [canvasTone, setCanvasTone] = useState<"surface" | "white">("surface");
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const activeCode =
    tab === "react" ? item.reactCode : tab === "html" ? item.htmlCode : item.cssCode;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(activeCode);
    setCopied(true);
    toast.success(`Copied ${item.name} (${tab.toUpperCase()})`);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-2xl overflow-hidden rounded-2xl border-border bg-background p-6">
        <DialogHeader>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{item.category}</span>
            <span>·</span>
            <span className="font-medium text-cobalt">{item.tier}</span>
          </div>
          <DialogTitle className="text-xl font-semibold tracking-tight">{item.name}</DialogTitle>
          <DialogDescription>{item.summary}</DialogDescription>
        </DialogHeader>

        <div className="min-w-0 space-y-4">
          <div className="relative overflow-hidden rounded-xl border border-border">
            <div className="absolute top-3 right-3 z-10 inline-flex rounded-lg border border-border bg-background/90 p-0.5 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setCanvasTone("surface")}
                className={cn(
                  "cursor-pointer rounded-md px-2 py-1 transition-colors",
                  canvasTone === "surface"
                    ? "bg-surface text-foreground"
                    : "text-muted-foreground",
                )}
              >
                Studio
              </button>
              <button
                type="button"
                onClick={() => setCanvasTone("white")}
                className={cn(
                  "cursor-pointer rounded-md px-2 py-1 transition-colors",
                  canvasTone === "white"
                    ? "bg-surface text-foreground"
                    : "text-muted-foreground",
                )}
              >
                Pure
              </button>
            </div>

            <div
              className={cn(
                "flex min-h-48 items-center justify-center p-8 transition-colors",
                canvasTone === "surface" ? "bg-surface" : "bg-background",
              )}
            >
              <DesignDemoStage id={item.id} />
            </div>
          </div>

          <Tabs value={tab} onValueChange={(v) => setTab(v as "react" | "html" | "css")} className="min-w-0">
            <div className="flex items-center justify-between gap-2">
              <TabsList className="bg-surface">
                <TabsTrigger value="react">React</TabsTrigger>
                <TabsTrigger value="html">HTML</TabsTrigger>
                <TabsTrigger value="css">CSS</TabsTrigger>
              </TabsList>
              <Button variant="obsidian" size="sm" onClick={handleCopy}>
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? "Copied" : `Copy ${tab.toUpperCase()}`}
              </Button>
            </div>

            <TabsContent value="react" className="mt-3">
              <pre className="max-h-60 max-w-full overflow-auto rounded-xl border border-border bg-obsidian p-4 font-mono text-xs leading-relaxed text-obsidian-foreground">
                <code>{item.reactCode}</code>
              </pre>
            </TabsContent>
            <TabsContent value="html" className="mt-3">
              <pre className="max-h-60 max-w-full overflow-auto rounded-xl border border-border bg-obsidian p-4 font-mono text-xs leading-relaxed text-obsidian-foreground">
                <code>{item.htmlCode}</code>
              </pre>
            </TabsContent>
            <TabsContent value="css" className="mt-3">
              <pre className="max-h-60 max-w-full overflow-auto rounded-xl border border-border bg-obsidian p-4 font-mono text-xs leading-relaxed text-obsidian-foreground">
                <code>{item.cssCode}</code>
              </pre>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}