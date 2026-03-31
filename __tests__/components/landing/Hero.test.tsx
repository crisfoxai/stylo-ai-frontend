import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/landing/Hero";

describe("Hero", () => {
  it("renders the beta badge", () => {
    render(<Hero />);
    expect(screen.getByText("Ahora en beta")).toBeInTheDocument();
  });

  it("renders the main heading", () => {
    render(<Hero />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders primary CTA link to waitlist", () => {
    render(<Hero />);
    const link = screen.getByText("Unirse gratis");
    expect(link.closest("a")).toHaveAttribute("href", "/waitlist");
  });

  it("renders demo button", () => {
    render(<Hero />);
    expect(screen.getByText("Ver demo")).toBeInTheDocument();
  });

  it("shows social proof", () => {
    render(<Hero />);
    expect(screen.getByText(/2,400\+/)).toBeInTheDocument();
    expect(screen.getByText(/early adopters/)).toBeInTheDocument();
  });
});
