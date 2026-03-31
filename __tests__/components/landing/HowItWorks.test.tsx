import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HowItWorks } from "@/components/landing/HowItWorks";

describe("HowItWorks", () => {
  it("renders section heading", () => {
    render(<HowItWorks />);
    expect(screen.getByText(/De armario caótico a looks perfectos/)).toBeInTheDocument();
  });

  it("renders all 3 step numbers", () => {
    render(<HowItWorks />);
    expect(screen.getByText("01")).toBeInTheDocument();
    expect(screen.getByText("02")).toBeInTheDocument();
    expect(screen.getByText("03")).toBeInTheDocument();
  });

  it("renders step titles", () => {
    render(<HowItWorks />);
    expect(screen.getByText("Escanea tu ropa")).toBeInTheDocument();
    expect(screen.getByText("Pide tu outfit")).toBeInTheDocument();
    expect(screen.getByText("Sal con estilo")).toBeInTheDocument();
  });

  it("renders badge", () => {
    render(<HowItWorks />);
    expect(screen.getByText("Cómo funciona")).toBeInTheDocument();
  });
});
