import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryProvider } from "@/components/providers/query-provider";
import WaitlistPage from "@/app/waitlist/page";

function renderPage() {
  return render(
    <QueryProvider>
      <WaitlistPage />
    </QueryProvider>
  );
}

describe("WaitlistPage", () => {
  it("renders waitlist heading", () => {
    renderPage();
    expect(screen.getByText(/primeros 5,000/i)).toBeInTheDocument();
  });

  it("renders email input", () => {
    renderPage();
    expect(screen.getByPlaceholderText("tu@email.com")).toBeInTheDocument();
  });

  it("renders submit button", () => {
    renderPage();
    expect(screen.getByText("Unirme a la lista")).toBeInTheDocument();
  });
});
