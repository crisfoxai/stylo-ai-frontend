import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryProvider } from "@/components/providers/query-provider";
import PricingPage from "@/app/pricing/page";

function renderPage() {
  return render(
    <QueryProvider>
      <PricingPage />
    </QueryProvider>
  );
}

describe("PricingPage", () => {
  it("renders pricing plans", () => {
    renderPage();
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("Premium")).toBeInTheDocument();
  });

  it("renders navbar", () => {
    renderPage();
    expect(screen.getAllByText("AI").length).toBeGreaterThan(0);
  });

  it("renders footer", () => {
    renderPage();
    expect(screen.getByText(/Todos los derechos reservados/)).toBeInTheDocument();
  });
});
