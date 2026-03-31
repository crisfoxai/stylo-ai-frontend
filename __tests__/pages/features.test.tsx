import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryProvider } from "@/components/providers/query-provider";
import FeaturesPage from "@/app/features/page";

function renderPage() {
  return render(
    <QueryProvider>
      <FeaturesPage />
    </QueryProvider>
  );
}

describe("FeaturesPage", () => {
  it("renders features section", () => {
    renderPage();
    expect(screen.getByText("Escaneo con IA")).toBeInTheDocument();
  });

  it("renders how it works section", () => {
    renderPage();
    expect(screen.getByText("01")).toBeInTheDocument();
  });

  it("renders footer", () => {
    renderPage();
    expect(screen.getByText(/Todos los derechos reservados/)).toBeInTheDocument();
  });
});
