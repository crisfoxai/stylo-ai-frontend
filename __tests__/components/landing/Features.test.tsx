import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Features } from "@/components/landing/Features";

describe("Features", () => {
  it("renders section heading", () => {
    render(<Features />);
    expect(screen.getByText("Todo lo que necesitas para vestir mejor")).toBeInTheDocument();
  });

  it("renders all feature titles", () => {
    render(<Features />);
    expect(screen.getByText("Escaneo con IA")).toBeInTheDocument();
    expect(screen.getByText("Outfits inteligentes")).toBeInTheDocument();
    expect(screen.getByText("Prueba virtual")).toBeInTheDocument();
    expect(screen.getByText("Aprende contigo")).toBeInTheDocument();
  });

  it("renders feature descriptions", () => {
    render(<Features />);
    expect(screen.getByText(/Fotografía tus prendas/)).toBeInTheDocument();
  });

  it("shows Próximamente badge on virtual try-on", () => {
    render(<Features />);
    expect(screen.getByText("Próximamente")).toBeInTheDocument();
  });

  it("renders Funcionalidades badge", () => {
    render(<Features />);
    expect(screen.getByText("Funcionalidades")).toBeInTheDocument();
  });
});
