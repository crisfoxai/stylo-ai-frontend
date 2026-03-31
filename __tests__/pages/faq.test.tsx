import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryProvider } from "@/components/providers/query-provider";
import FAQPage from "@/app/faq/page";

function renderPage() {
  return render(
    <QueryProvider>
      <FAQPage />
    </QueryProvider>
  );
}

describe("FAQPage", () => {
  it("renders FAQ section", () => {
    renderPage();
    expect(screen.getByText("Preguntas frecuentes")).toBeInTheDocument();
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
