import { Code2 } from "lucide-react";
import type { DesignItem } from "@/data/designs";
import { DesignDemoStage } from "./DesignDemos";

export function DesignCard({
  item,
  onInspect,
}: {
  item: DesignItem;
  onInspect: (item: DesignItem) => void;
}) {
  return (
    <article className="group flex flex-col">
      <div className="stage-card-surface relative flex h-56 items-center justify-center overflow-hidden rounded-2xl p-6">
        <DesignDemoStage id={item.id} />

        <button
          type="button"
          onClick={() => onInspect(item)}
          className="absolute top-3 right-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-background/95 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-xs opacity-100 transition-all duration-150 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 hover:border-cobalt/40 hover:text-cobalt"
        >
          <Code2 className="size-3" />
          <span>Code</span>
        </button>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
        <button
          type="button"
          onClick={() => onInspect(item)}
          className="cursor-pointer text-left text-sm font-medium text-foreground transition-colors hover:text-cobalt"
        >
          {item.name}
        </button>
        <span className="text-xs text-muted-foreground">{item.category}</span>
      </div>
    </article>
  );
}