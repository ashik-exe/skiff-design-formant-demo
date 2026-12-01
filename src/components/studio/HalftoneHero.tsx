import { Link } from "@tanstack/react-router";
import { Check, Terminal } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CanvasCodeDialog } from "./CanvasCodeDialog";
import {
  DEFAULT_HALFTONE_CONFIG,
  HalftoneOceanCanvas,
  type HalftoneConfig,
} from "./HalftoneOceanCanvas";
import { SiteHeader } from "./SiteHeader";
import { PixelSkiffBoat } from "./SkiffMark";

const CLI_CMD = "npx skiff-ui@latest add";

export function HalftoneHero({ onMcpClick }: { onMcpClick: () => void }) {
  const boatRef = useRef<HTMLDivElement | null>(null);
  const [config, setConfig] = useState<HalftoneConfig>(DEFAULT_HALFTONE_CONFIG);
  const [canvasDialogOpen, setCanvasDialogOpen] = useState(false);
  const [rippleSignal, setRippleSignal] = useState(0);
  const [cliCopied, setCliCopied] = useState(false);

  const handleCopyCli = async () => {
    await navigator.clipboard.writeText(CLI_CMD);
    setCliCopied(true);
    toast.success(`Copied "${CLI_CMD}"`);
    window.setTimeout(() => setCliCopied(false), 1800);
  };

  return (
    <section className="hero-sky-fallback relative isolate overflow-hidden">
      <HalftoneOceanCanvas config={config} boatRef={boatRef} rippleSignal={rippleSignal} />

      <SiteHeader tone="hero" onMcpClick={onMcpClick} />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-12 pb-20 text-center sm:pt-16 sm:pb-24 md:pt-20 md:pb-28">
        <h1 className="animate-hero-rise max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-hero-foreground sm:text-6xl md:text-[72px] md:leading-[1.03]">
          Good designs.
          <br />
          Yours to ship.
        </h1>

        <p
          className="animate-hero-rise mt-5 max-w-md text-base leading-relaxed text-hero-muted sm:text-[17px]"
          style={{ animationDelay: "90ms" }}
        >
          Tactile interactive interfaces crafted for real software.
          <br />
          Copy-ready in React, HTML, and Figma.
        </p>

        <div
          className="animate-hero-rise mt-8 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "160ms" }}
        >
          <Button asChild variant="obsidian" size="lg" className="px-6">
            <Link to="/designs">Browse all designs</Link>
          </Button>

          <Button variant="heroLight" size="lg" className="px-5" onClick={handleCopyCli}>
            {cliCopied ? (
              <Check className="size-4 text-cobalt" />
            ) : (
              <Terminal className="size-4 text-foreground/80" />
            )}
            <span>{cliCopied ? "Copied CLI" : "Copy CLI"}</span>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setCanvasDialogOpen(true)}
          className="animate-hero-rise mt-5 cursor-pointer text-xs font-medium text-hero-muted/90 underline-offset-4 transition-colors hover:text-hero-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-hero-foreground rounded"
          style={{ animationDelay: "230ms" }}
        >
          This background is a free design too
        </button>

        {/* Pixel skiff riding the center halftone tide */}
        <div
          ref={boatRef}
          className="mt-16 sm:mt-20 will-change-transform"
        >
          <PixelSkiffBoat onClick={() => setRippleSignal((n) => n + 1)} />
        </div>
      </div>

      <CanvasCodeDialog
        open={canvasDialogOpen}
        onOpenChange={setCanvasDialogOpen}
        config={config}
        onConfigChange={setConfig}
      />
    </section>
  );
}