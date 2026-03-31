import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/landing/Footer";

describe("Footer", () => {
  it("renders the logo", () => {
    render(<Footer />);
    expect(screen.getByText("AI")).toBeInTheDocument();
  });

  it("renders section headings", () => {
    render(<Footer />);
    expect(screen.getByText("Producto")).toBeInTheDocument();
    expect(screen.getByText("Legal")).toBeInTheDocument();
    expect(screen.getByText("Empresa")).toBeInTheDocument();
  });

  it("renders copyright", () => {
    render(<Footer />);
    expect(screen.getByText(/Stylo AI. Todos los derechos reservados/)).toBeInTheDocument();
  });

  it("renders product links", () => {
    render(<Footer />);
    expect(screen.getByText("Funcionalidades")).toBeInTheDocument();
    expect(screen.getByText("Precios")).toBeInTheDocument();
  });

  it("renders legal links", () => {
    render(<Footer />);
    expect(screen.getByText("Términos de uso")).toBeInTheDocument();
    expect(screen.getByText("Política de privacidad")).toBeInTheDocument();
  });

  it("renders branding description", () => {
    render(<Footer />);
    expect(screen.getByText(/Tu guardarropa, potenciado por IA/)).toBeInTheDocument();
  });
});
