import { describe, expect, it } from "vitest";
import { DESIGN_ITEMS } from "@/data/designs";

describe("skiff.design catalogue integrity", () => {
  it("ships 8 unique interactive designs with React, HTML, and CSS snippets", () => {
    expect(DESIGN_ITEMS).toHaveLength(8);
    const ids = new Set(DESIGN_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(8);

    for (const item of DESIGN_ITEMS) {
      expect(item.reactCode.trim().length).toBeGreaterThan(20);
      expect(item.htmlCode.trim().length).toBeGreaterThan(10);
      expect(item.cssCode.trim().length).toBeGreaterThan(15);
    }
  });
});