import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import AuthPage from "@/app/auth/page";

describe("AuthPage", () => {
  it("renders the logo", () => {
    render(<AuthPage />);
    expect(screen.getByText("AI")).toBeInTheDocument();
  });

  it("renders Google auth button", () => {
    render(<AuthPage />);
    expect(screen.getByText("Continuar con Google")).toBeInTheDocument();
  });

  it("renders login form by default", () => {
    render(<AuthPage />);
    expect(screen.getByText("Iniciar sesión")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Contraseña")).toBeInTheDocument();
  });

  it("toggles to register form", () => {
    render(<AuthPage />);
    fireEvent.click(screen.getByText("Registrate"));
    expect(screen.getByText("Crear cuenta")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Nombre")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Apellido")).toBeInTheDocument();
  });

  it("renders legal links", () => {
    render(<AuthPage />);
    expect(screen.getByText("Términos")).toBeInTheDocument();
    expect(screen.getByText("Política de Privacidad")).toBeInTheDocument();
  });

  it("toggles back to login", () => {
    render(<AuthPage />);
    fireEvent.click(screen.getByText("Registrate"));
    fireEvent.click(screen.getByText("Iniciá sesión"));
    expect(screen.getByText("Iniciar sesión")).toBeInTheDocument();
  });

  it("renders divider", () => {
    render(<AuthPage />);
    expect(screen.getByText("o")).toBeInTheDocument();
  });
});
