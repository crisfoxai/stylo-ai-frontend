import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryProvider } from "@/components/providers/query-provider";
import HomePage from "@/app/page";

function renderPage() {
  return render(
    <QueryProvider>
      <HomePage />
    </QueryProvider>
  );
}

describe("HomePage", () => {
  it("renders the hero heading", () => {
    renderPage();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("renders features section", () => {
    renderPage();
    expect(screen.getByText("Escaneo con IA")).toBeInTheDocument();
  });

  it("renders pricing section", () => {
    renderPage();
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(screen.getByText("Premium")).toBeInTheDocument();
  });

  it("renders FAQ section", () => {
    renderPage();
    expect(screen.getByText("Preguntas frecuentes")).toBeInTheDocument();
  });

  it("renders footer", () => {
    renderPage();
    expect(screen.getByText(/Todos los derechos reservados/)).toBeInTheDocument();
  });
});
