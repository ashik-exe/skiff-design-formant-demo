import { Link } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SkiffWordmark } from "./SkiffMark";

export function SiteFooter() {
  const [copied, setCopied] = useState(false);

  const copyCli = async () => {
    await navigator.clipboard?.writeText("npx skiff-ui@latest add");
    setCopied(true);
    toast.success("Copied CLI command");
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <footer className="border-t border-border/80 bg-background pt-14 pb-28">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-2.5">
          <Link to="/">
            <SkiffWordmark tone="light" />
          </Link>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Independent UI craft studio building copy-ready interactive primitives in React, HTML,
            and Figma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <Link to="/designs" className="transition-colors hover:text-foreground">
            Designs
          </Link>
          <Link to="/licence" className="transition-colors hover:text-foreground">
            Licence
          </Link>
          <Link to="/pricing" className="transition-colors hover:text-foreground">
            Pricing
          </Link>
          <button
            type="button"
            onClick={copyCli}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-cobalt/40"
          >
            <span>npx skiff-ui add</span>
            {copied ? (
              <Check className="size-3 text-cobalt" />
            ) : (
              <Copy className="size-3 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}