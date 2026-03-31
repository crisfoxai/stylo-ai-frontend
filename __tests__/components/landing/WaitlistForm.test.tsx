import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryProvider } from "@/components/providers/query-provider";
import { WaitlistForm } from "@/components/landing/WaitlistForm";

function renderForm(props = {}) {
  return render(
    <QueryProvider>
      <WaitlistForm {...props} />
    </QueryProvider>
  );
}

describe("WaitlistForm", () => {
  it("renders default heading and subheading", () => {
    renderForm();
    expect(screen.getByText("Sé el primero en saberlo")).toBeInTheDocument();
    expect(screen.getByText(/2,400 personas/)).toBeInTheDocument();
  });

  it("renders custom heading and subheading", () => {
    renderForm({ heading: "Custom Title", subheading: "Custom sub" });
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
    expect(screen.getByText("Custom sub")).toBeInTheDocument();
  });

  it("renders email input and submit button", () => {
    renderForm();
    expect(screen.getByPlaceholderText("tu@email.com")).toBeInTheDocument();
    expect(screen.getByText("Unirme a la lista")).toBeInTheDocument();
  });

  it("renders privacy link", () => {
    renderForm();
    expect(screen.getByText("Privacidad")).toBeInTheDocument();
  });

  it("shows validation error for invalid email", async () => {
    renderForm();
    const button = screen.getByText("Unirme a la lista");
    fireEvent.click(button);
    await waitFor(() => {
      expect(screen.getByText(/email válido/i)).toBeInTheDocument();
    });
  });

  it("renders standalone variant with different layout", () => {
    renderForm({ variant: "standalone" });
    const section = screen.getByText("Sé el primero en saberlo").closest("section");
    expect(section?.className).toContain("min-h-screen");
  });
});
