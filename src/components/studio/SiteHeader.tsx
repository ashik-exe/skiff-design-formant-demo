import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { SkiffWordmark } from "./SkiffMark";

const NAV_LINKS = [
  { label: "Designs", to: "/designs" as const },
  { label: "Licence", to: "/licence" as const },
  { label: "Pricing", to: "/pricing" as const },
];

export function SiteHeader({
  tone = "light",
  onMcpClick,
}: {
  tone?: "hero" | "light";
  onMcpClick?: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHero = tone === "hero";

  return (
    <header
      className={cn(
        "relative z-30 w-full",
        !isHero && "border-b border-border/70 bg-background/90 backdrop-blur-md sticky top-0",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring rounded-md">
          <SkiffWordmark tone={tone} />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 sm:flex">
          <Link
            to="/designs"
            className={cn(
              "text-sm font-medium transition-opacity",
              isHero
                ? "text-hero-foreground/90 hover:text-hero-foreground"
                : "text-foreground/75 hover:text-foreground",
            )}
          >
            Designs
          </Link>

          {onMcpClick ? (
            <button
              type="button"
              onClick={onMcpClick}
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer transition-opacity",
                isHero
                  ? "text-hero-foreground/90 hover:text-hero-foreground"
                  : "text-foreground/75 hover:text-foreground",
              )}
            >
              <span>MCP</span>
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                  isHero
                    ? "bg-hero-glass text-hero-foreground"
                    : "bg-cobalt-soft text-cobalt-deep",
                )}
              >
                Soon
              </span>
            </button>
          ) : (
            <Link
              to="/"
              hash="mcp"
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-medium transition-opacity",
                isHero
                  ? "text-hero-foreground/90 hover:text-hero-foreground"
                  : "text-foreground/75 hover:text-foreground",
              )}
            >
              <span>MCP</span>
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase",
                  isHero
                    ? "bg-hero-glass text-hero-foreground"
                    : "bg-cobalt-soft text-cobalt-deep",
                )}
              >
                Soon
              </span>
            </Link>
          )}

          <Link
            to="/licence"
            className={cn(
              "text-sm font-medium transition-opacity",
              isHero
                ? "text-hero-foreground/90 hover:text-hero-foreground"
                : "text-foreground/75 hover:text-foreground",
            )}
          >
            Licence
          </Link>

          <Link
            to="/pricing"
            className={cn(
              "text-sm font-medium transition-opacity",
              isHero
                ? "text-hero-foreground/90 hover:text-hero-foreground"
                : "text-foreground/75 hover:text-foreground",
            )}
          >
            Pricing
          </Link>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-lg sm:hidden cursor-pointer",
            isHero
              ? "text-hero-foreground hover:bg-hero-glass"
              : "text-foreground hover:bg-surface",
          )}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={cn(
            "sm:hidden border-t px-5 py-4 flex flex-col gap-3",
            isHero
              ? "border-hero-foreground/15 bg-cobalt-deep/95 backdrop-blur-md text-hero-foreground"
              : "border-border bg-background text-foreground",
          )}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/"
            hash="mcp"
            onClick={() => {
              setMobileOpen(false);
              onMcpClick?.();
            }}
            className="inline-flex items-center gap-2 py-1.5 text-sm font-medium"
          >
            <span>MCP</span>
            <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase bg-hero-glass">
              Soon
            </span>
          </Link>
        </div>
      )}
    </header>
  );
}