import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FAQ } from "@/components/landing/FAQ";

describe("FAQ", () => {
  it("renders section heading", () => {
    render(<FAQ />);
    expect(screen.getByText("Preguntas frecuentes")).toBeInTheDocument();
  });

  it("renders FAQ badge", () => {
    render(<FAQ />);
    expect(screen.getByText("FAQ")).toBeInTheDocument();
  });

  it("renders all questions", () => {
    render(<FAQ />);
    expect(screen.getByText("¿Cuándo estará disponible Stylo AI?")).toBeInTheDocument();
    expect(screen.getByText("¿En qué plataformas estará disponible?")).toBeInTheDocument();
    expect(screen.getByText("¿Cómo funciona el escaneo con IA?")).toBeInTheDocument();
  });

  it("renders contact link", () => {
    render(<FAQ />);
    const contactLink = screen.getByText("Contáctanos");
    expect(contactLink).toHaveAttribute("href", "mailto:hello@styloai.app");
  });

  it("renders no-answer text", () => {
    render(<FAQ />);
    expect(screen.getByText(/¿No encuentras respuesta/)).toBeInTheDocument();
  });
});
