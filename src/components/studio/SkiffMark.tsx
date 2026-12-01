import { cn } from "@/lib/utils";

export function SkiffWordmark({
  tone = "hero",
  className,
}: {
  tone?: "hero" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-semibold tracking-tight select-none",
        tone === "hero" ? "text-hero-foreground" : "text-foreground",
        className,
      )}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="13" width="16" height="3.2" rx="1.6" fill="currentColor" />
        <path d="M9.5 3L16 11.4H9.5V3Z" fill="currentColor" />
        <path d="M8 5.6L4.2 11.4H8V5.6Z" fill="currentColor" opacity="0.72" />
      </svg>
      <span className="text-[15px] leading-none">
        skiff.design
        <sup className="ml-0.5 text-[9px] font-medium opacity-70">TM</sup>
      </span>
    </span>
  );
}

export function PixelSkiffBoat({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Send a ripple across the halftone tide"
      title="Click to send a ripple"
      className={cn(
        "group relative cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cobalt rounded-md p-1 transition-transform duration-300 hover:scale-110 active:scale-95",
        className,
      )}
    >
      <svg
        width="44"
        height="40"
        viewBox="0 0 22 20"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="drop-shadow-[0_4px_12px_oklch(0.32_0.16_264_/_0.26)]"
      >
        {/* Mast */}
        <rect x="10" y="2" width="1.5" height="12" fill="var(--obsidian)" />
        {/* Main sail (bright crisp white) */}
        <path d="M11.5 3.5H13V5H14.5V7H16V9.5H17.5V12.5H11.5V3.5Z" fill="var(--background)" />
        {/* Foresail (subtle silver-blue tint) */}
        <path d="M8.5 6.5H10V12.5H6V10.5H7.2V8.5H8.5V6.5Z" fill="var(--cobalt-soft)" />
        {/* Hull */}
        <rect x="4" y="14" width="14" height="2" fill="var(--obsidian)" />
        <rect x="5.5" y="16" width="11" height="1.5" fill="var(--obsidian)" />
        {/* Subtle cobalt reflection under hull */}
        <rect x="6.5" y="18.2" width="9" height="1" fill="var(--cobalt)" opacity="0.45" />
      </svg>
    </button>
  );
}