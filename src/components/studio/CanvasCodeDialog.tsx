import { Check, Copy, RotateCcw, Sparkles } from "lucide-react";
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
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { DEFAULT_HALFTONE_CONFIG, type HalftoneConfig } from "./HalftoneOceanCanvas";

function buildCanvasSnippet(config: HalftoneConfig): string {
  return `// Skiff Halftone Tide — zero-dependency Bayer dither canvas
// Pitch: ${config.pitch}px | Speed: ${config.speed.toFixed(1)}x | Amplitude: ${config.amplitude.toFixed(1)}x
import { HalftoneOceanCanvas } from "@/components/studio/HalftoneOceanCanvas";

export function HeroBackdrop() {
  return (
    <section className="relative min-h-[620px] overflow-hidden">
      <HalftoneOceanCanvas
        config={{
          pitch: ${config.pitch},
          speed: ${Number(config.speed.toFixed(1))},
          amplitude: ${Number(config.amplitude.toFixed(1))},
          interactive: ${config.interactive},
        }}
      />
    </section>
  );
}`;
}

export function CanvasCodeDialog({
  open,
  onOpenChange,
  config,
  onConfigChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  config: HalftoneConfig;
  onConfigChange: (next: HalftoneConfig) => void;
}) {
  const [copied, setCopied] = useState(false);
  const snippet = buildCanvasSnippet(config);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet);
    setCopied(true);
    toast.success("Halftone Tide snippet copied");
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-xl overflow-hidden rounded-2xl border-border bg-background p-6">
        <DialogHeader>
          <div className="flex items-center gap-2 text-xs font-medium text-cobalt">
            <Sparkles className="size-3.5" />
            <span>Free background design #00</span>
          </div>
          <DialogTitle className="text-xl font-semibold tracking-tight">
            Halftone Tide Canvas
          </DialogTitle>
          <DialogDescription>
            Adjust the live hero wave behind this panel, then copy the configured React snippet.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-4 rounded-xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-4">
            <label className="text-xs font-medium text-foreground">
              Pixel pitch <span className="font-mono text-muted-foreground">{config.pitch}px</span>
            </label>
            <Slider
              className="w-44"
              min={4}
              max={8}
              step={1}
              value={[config.pitch]}
              onValueChange={([val]) =>
                onConfigChange({ ...config, pitch: val ?? DEFAULT_HALFTONE_CONFIG.pitch })
              }
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <label className="text-xs font-medium text-foreground">
              Tide speed{" "}
              <span className="font-mono text-muted-foreground">{config.speed.toFixed(1)}x</span>
            </label>
            <Slider
              className="w-44"
              min={0}
              max={2.4}
              step={0.2}
              value={[config.speed]}
              onValueChange={([val]) =>
                onConfigChange({ ...config, speed: val ?? DEFAULT_HALFTONE_CONFIG.speed })
              }
            />
          </div>

          <div className="flex items-center justify-between gap-4">
            <label className="text-xs font-medium text-foreground">
              Wave swell{" "}
              <span className="font-mono text-muted-foreground">
                {config.amplitude.toFixed(1)}x
              </span>
            </label>
            <Slider
              className="w-44"
              min={0.4}
              max={2}
              step={0.2}
              value={[config.amplitude]}
              onValueChange={([val]) =>
                onConfigChange({ ...config, amplitude: val ?? DEFAULT_HALFTONE_CONFIG.amplitude })
              }
            />
          </div>

          <div className="flex items-center justify-between border-t border-border/80 pt-3">
            <span className="text-xs font-medium text-foreground">Pointer wake & click ripple</span>
            <Switch
              checked={config.interactive}
              onCheckedChange={(checked) => onConfigChange({ ...config, interactive: checked })}
            />
          </div>
        </div>

        <pre className="max-w-full overflow-x-auto rounded-xl border border-border bg-obsidian p-4 font-mono text-xs leading-relaxed text-obsidian-foreground">
          <code>{snippet}</code>
        </pre>

        <div className="flex items-center justify-between gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onConfigChange(DEFAULT_HALFTONE_CONFIG)}
          >
            <RotateCcw className="size-3.5" />
            Reset defaults
          </Button>
          <Button variant="obsidian" size="sm" onClick={handleCopy}>
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy React snippet"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}