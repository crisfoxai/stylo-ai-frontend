import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AuthProvider } from "@/components/providers/auth-provider";
import SettingsPage from "@/app/settings/page";

function renderPage() {
  return render(
    <AuthProvider>
      <SettingsPage />
    </AuthProvider>
  );
}

describe("SettingsPage", () => {
  it("renders page heading", () => {
    renderPage();
    expect(screen.getByText("Configuración")).toBeInTheDocument();
  });

  it("renders section headings", () => {
    renderPage();
    expect(screen.getByText("Cuenta")).toBeInTheDocument();
    expect(screen.getByText("Mi Estilo")).toBeInTheDocument();
    expect(screen.getByText("Suscripción")).toBeInTheDocument();
    expect(screen.getByText("App")).toBeInTheDocument();
  });

  it("renders logout button", () => {
    renderPage();
    expect(screen.getByText("Cerrar sesión")).toBeInTheDocument();
  });

  it("renders settings items", () => {
    renderPage();
    expect(screen.getByText("Editar perfil")).toBeInTheDocument();
    expect(screen.getByText("Notificaciones")).toBeInTheDocument();
    expect(screen.getByText("Ver planes")).toBeInTheDocument();
  });

  it("renders legal links", () => {
    renderPage();
    expect(screen.getByText("Términos de uso")).toBeInTheDocument();
    expect(screen.getByText("Privacidad")).toBeInTheDocument();
  });
});
