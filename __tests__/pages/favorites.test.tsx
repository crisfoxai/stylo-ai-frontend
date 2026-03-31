import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FavoritesPage from "@/app/favorites/page";

describe("FavoritesPage", () => {
  it("renders page heading", () => {
    render(<FavoritesPage />);
    expect(screen.getByText("Favoritos")).toBeInTheDocument();
  });

  it("renders filter badges", () => {
    render(<FavoritesPage />);
    expect(screen.getByText("Todos")).toBeInTheDocument();
    expect(screen.getByText("Esta semana")).toBeInTheDocument();
    expect(screen.getByText("Trabajo")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(<FavoritesPage />);
    expect(screen.getByText("Sin favoritos aún")).toBeInTheDocument();
  });

  it("renders discover link", () => {
    render(<FavoritesPage />);
    const link = screen.getByText("Descubrir outfits");
    expect(link.closest("a")).toHaveAttribute("href", "/recommendations");
  });
});
