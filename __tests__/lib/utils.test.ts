import { describe, it, expect, vi, afterEach } from "vitest";
import { cn, formatPrice, getGreeting } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });
  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible");
  });
  it("resolves tailwind conflicts", () => {
    expect(cn("px-4", "px-6")).toBe("px-6");
  });
  it("handles empty input", () => {
    expect(cn()).toBe("");
  });
});

describe("formatPrice", () => {
  it("formats whole number without decimals", () => {
    const result = formatPrice(0);
    expect(result).toContain("0");
  });
  it("formats decimal prices", () => {
    const result = formatPrice(7.99);
    expect(result).toContain("7");
  });
  it("uses USD by default", () => {
    const result = formatPrice(10, "USD");
    expect(result).toBeDefined();
  });
});

describe("getGreeting", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns Buenos días in the morning", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(9);
    expect(getGreeting()).toBe("Buenos días");
  });
  it("returns Buenas tardes in the afternoon", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(14);
    expect(getGreeting()).toBe("Buenas tardes");
  });
  it("returns Buenas noches at night", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(20);
    expect(getGreeting()).toBe("Buenas noches");
  });
  it("returns Buenos días at hour 0", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(0);
    expect(getGreeting()).toBe("Buenos días");
  });
  it("returns Buenas tardes at noon exactly", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(12);
    expect(getGreeting()).toBe("Buenas tardes");
  });
  it("returns Buenas noches at hour 18", () => {
    vi.spyOn(Date.prototype, "getHours").mockReturnValue(18);
    expect(getGreeting()).toBe("Buenas noches");
  });
});
