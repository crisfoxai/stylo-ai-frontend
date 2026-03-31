import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Pricing } from "@/components/landing/Pricing";

describe("Pricing", () => {
  it("renders section heading", () => {
    render(<Pricing />);
    expect(screen.getByText("Simple, transparente, sin sorpresas")).toBeInTheDocument();
  });

  it("renders both plan names", () => {
    render(<Pricing />);
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("Premium")).toBeInTheDocument();
  });

  it("renders prices", () => {
    render(<Pricing />);
    expect(screen.getByText("$0")).toBeInTheDocument();
    expect(screen.getByText("$7.99")).toBeInTheDocument();
  });

  it("shows popular badge", () => {
    render(<Pricing />);
    expect(screen.getByText("Más popular")).toBeInTheDocument();
  });

  it("renders CTA buttons", () => {
    render(<Pricing />);
    expect(screen.getByText("Empezar gratis")).toBeInTheDocument();
    expect(screen.getByText("Unirse a la lista")).toBeInTheDocument();
  });

  it("shows money-back guarantee", () => {
    render(<Pricing />);
    expect(screen.getByText(/Garantía de devolución/)).toBeInTheDocument();
  });

  it("renders feature list items", () => {
    render(<Pricing />);
    expect(screen.getByText("Prendas ilimitadas")).toBeInTheDocument();
    expect(screen.getByText("Hasta 20 prendas escaneadas")).toBeInTheDocument();
  });
});
