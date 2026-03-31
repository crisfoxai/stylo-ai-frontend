import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuthProvider } from "@/components/providers/auth-provider";
import DashboardPage from "@/app/dashboard/page";

function renderPage() {
  return render(
    <AuthProvider>
      <DashboardPage />
    </AuthProvider>
  );
}

describe("DashboardPage", () => {
  it("renders greeting", () => {
    renderPage();
    expect(screen.getByText(/Buenos|Buenas/)).toBeInTheDocument();
  });

  it("renders quick action cards", () => {
    renderPage();
    expect(screen.getByText("Escanear prenda")).toBeInTheDocument();
    expect(screen.getByText("Nuevo outfit")).toBeInTheDocument();
    expect(screen.getByText("Mi guardarropa")).toBeInTheDocument();
    expect(screen.getByText("Favoritos")).toBeInTheDocument();
  });

  it("renders outfit del día section", () => {
    renderPage();
    expect(screen.getByText("Outfit del día")).toBeInTheDocument();
  });

  it("renders recent wardrobe section", () => {
    renderPage();
    expect(screen.getByText("Guardarropa reciente")).toBeInTheDocument();
  });

  it("renders empty state", () => {
    renderPage();
    expect(screen.getByText(/Aún no tenés prendas/)).toBeInTheDocument();
  });

  it("renders scan CTA button", () => {
    renderPage();
    expect(screen.getByText("Empezar a escanear")).toBeInTheDocument();
  });
});
