import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "@/components/landing/Navbar";

describe("Navbar", () => {
  it("renders the logo", () => {
    render(<Navbar />);
    expect(screen.getByText("AI")).toBeInTheDocument();
  });

  it("renders auth link", () => {
    render(<Navbar />);
    const links = screen.getAllByText("Iniciar sesión");
    expect(links.length).toBeGreaterThan(0);
  });

  it("renders waitlist link", () => {
    render(<Navbar />);
    const links = screen.getAllByText("Unirse a la lista");
    expect(links.length).toBeGreaterThan(0);
  });

  it("renders mobile menu button", () => {
    render(<Navbar />);
    expect(screen.getByLabelText("Abrir menú")).toBeInTheDocument();
  });

  it("renders navigation items", () => {
    render(<Navbar />);
    expect(screen.getAllByText("Features").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Precios").length).toBeGreaterThan(0);
  });
});
