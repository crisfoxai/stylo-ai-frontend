import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import WardrobePage from "@/app/wardrobe/page";

describe("WardrobePage", () => {
  it("renders page heading", () => {
    render(<WardrobePage />);
    expect(screen.getByText("Mi Guardarropa")).toBeInTheDocument();
  });

  it("renders search input", () => {
    render(<WardrobePage />);
    expect(screen.getByPlaceholderText("Buscá una prenda...")).toBeInTheDocument();
  });

  it("renders category filters", () => {
    render(<WardrobePage />);
    expect(screen.getByText("Todas")).toBeInTheDocument();
    expect(screen.getByText("Tops")).toBeInTheDocument();
    expect(screen.getByText("Bottoms")).toBeInTheDocument();
    expect(screen.getByText("Zapatos")).toBeInTheDocument();
  });

  it("shows item count", () => {
    render(<WardrobePage />);
    expect(screen.getByText("0 prendas")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(<WardrobePage />);
    expect(screen.getByText("¡Empezá a escanear!")).toBeInTheDocument();
  });

  it("renders scan button", () => {
    render(<WardrobePage />);
    expect(screen.getByText("Escanear primera prenda")).toBeInTheDocument();
  });

  it("renders Escanear button in header", () => {
    render(<WardrobePage />);
    expect(screen.getByText("Escanear")).toBeInTheDocument();
  });
});
