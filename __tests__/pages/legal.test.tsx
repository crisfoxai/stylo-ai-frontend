import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import PrivacyPage from "@/app/legal/privacy/page";
import TermsPage from "@/app/legal/terms/page";

describe("PrivacyPage", () => {
  it("renders privacy heading", () => {
    render(<PrivacyPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Política de privacidad"
    );
  });

  it("renders privacy content sections", () => {
    render(<PrivacyPage />);
    expect(screen.getByText(/Información que recopilamos/)).toBeInTheDocument();
  });

  it("renders contact email", () => {
    render(<PrivacyPage />);
    expect(screen.getByText("privacy@styloai.app")).toBeInTheDocument();
  });
});

describe("TermsPage", () => {
  it("renders terms heading", () => {
    render(<TermsPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Términos de uso"
    );
  });

  it("renders terms content sections", () => {
    render(<TermsPage />);
    expect(screen.getByText(/Aceptación de los términos/)).toBeInTheDocument();
  });

  it("renders contact email", () => {
    render(<TermsPage />);
    expect(screen.getByText("legal@styloai.app")).toBeInTheDocument();
  });
});
