import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RecommendationsPage from "@/app/recommendations/page";

describe("RecommendationsPage", () => {
  it("renders page heading", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText("Recomendaciones")).toBeInTheDocument();
  });

  it("renders weather info", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText(/22°C/)).toBeInTheDocument();
  });

  it("renders mood options", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText("Casual")).toBeInTheDocument();
    expect(screen.getByText("Formal")).toBeInTheDocument();
    expect(screen.getByText("Relajado")).toBeInTheDocument();
  });

  it("renders event options", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText("Trabajo")).toBeInTheDocument();
    expect(screen.getByText("Cita")).toBeInTheDocument();
    expect(screen.getByText("Brunch")).toBeInTheDocument();
  });

  it("renders generate button", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText("Generar outfit")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    render(<RecommendationsPage />);
    expect(screen.getByText("Generá tu primer outfit")).toBeInTheDocument();
  });
});
