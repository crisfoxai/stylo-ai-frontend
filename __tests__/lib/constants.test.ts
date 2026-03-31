import { describe, it, expect } from "vitest";
import { NAV_ITEMS, FEATURES, STEPS, PRICING_PLANS, FAQ_ITEMS, FOOTER_LINKS } from "@/lib/constants";

describe("NAV_ITEMS", () => {
  it("has navigation items", () => {
    expect(NAV_ITEMS.length).toBeGreaterThan(0);
  });
  it("each item has label and href", () => {
    NAV_ITEMS.forEach((item) => {
      expect(item.label).toBeTruthy();
      expect(item.href).toBeTruthy();
    });
  });
});

describe("FEATURES", () => {
  it("has 4 features", () => {
    expect(FEATURES).toHaveLength(4);
  });
  it("each feature has icon, title, description", () => {
    FEATURES.forEach((f) => {
      expect(f.icon).toBeDefined();
      expect(f.title).toBeTruthy();
      expect(f.description).toBeTruthy();
    });
  });
  it("one feature has a badge", () => {
    expect(FEATURES.some((f) => f.badge)).toBe(true);
  });
});

describe("STEPS", () => {
  it("has 3 steps", () => {
    expect(STEPS).toHaveLength(3);
  });
  it("steps are numbered sequentially", () => {
    expect(STEPS.map((s) => s.number)).toEqual(["01", "02", "03"]);
  });
});

describe("PRICING_PLANS", () => {
  it("has 2 plans", () => {
    expect(PRICING_PLANS).toHaveLength(2);
  });
  it("has a free plan", () => {
    expect(PRICING_PLANS.some((p) => p.price === "$0")).toBe(true);
  });
  it("has a highlighted premium plan", () => {
    expect(PRICING_PLANS.some((p) => p.highlighted)).toBe(true);
  });
  it("each plan has features array", () => {
    PRICING_PLANS.forEach((p) => {
      expect(p.features.length).toBeGreaterThan(0);
    });
  });
});

describe("FAQ_ITEMS", () => {
  it("has FAQ items", () => {
    expect(FAQ_ITEMS.length).toBeGreaterThan(0);
  });
  it("each item has question and answer", () => {
    FAQ_ITEMS.forEach((item) => {
      expect(item.question).toBeTruthy();
      expect(item.answer).toBeTruthy();
    });
  });
});

describe("FOOTER_LINKS", () => {
  it("has producto, legal, empresa sections", () => {
    expect(FOOTER_LINKS.producto).toBeDefined();
    expect(FOOTER_LINKS.legal).toBeDefined();
    expect(FOOTER_LINKS.empresa).toBeDefined();
  });
  it("each link has label and href", () => {
    Object.values(FOOTER_LINKS).flat().forEach((link) => {
      expect(link.label).toBeTruthy();
      expect(link.href).toBeTruthy();
    });
  });
});
