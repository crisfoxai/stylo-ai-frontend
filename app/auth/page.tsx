"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  signInWithApple,
} from "@/lib/firebase";
import { syncUserProfile } from "@/lib/api";
import {
  loginSchema,
  registerSchema,
  type LoginFormData,
  type RegisterFormData,
} from "@/lib/validations";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const router = useRouter();

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const syncProfile = async (user: import("firebase/auth").UserCredential) => {
    try {
      const token = await user.user.getIdToken();
      await syncUserProfile(token);
    } catch {
      // Profile sync failure is non-blocking — user is already authenticated
      console.warn("Failed to sync profile with backend");
    }
  };

  const handleLogin = async (data: LoginFormData) => {
    try {
      const credential = await signInWithEmail(data.email, data.password);
      await syncProfile(credential);
      router.push("/dashboard");
    } catch {
      toast({
        title: "Error de autenticación",
        description: "Email o contraseña incorrectos.",
        variant: "destructive",
      });
    }
  };

  const handleRegister = async (data: RegisterFormData) => {
    try {
      const credential = await signUpWithEmail(data.email, data.password);
      await syncProfile(credential);
      router.push("/dashboard");
    } catch {
      toast({
        title: "Error de registro",
        description: "No se pudo crear la cuenta. Intentá de nuevo.",
        variant: "destructive",
      });
    }
  };

  const handleGoogle = async () => {
    try {
      const credential = await signInWithGoogle();
      await syncProfile(credential);
      router.push("/dashboard");
    } catch {
      toast({
        title: "Error",
        description: "No se pudo iniciar sesión con Google.",
        variant: "destructive",
      });
    }
  };

  const handleApple = async () => {
    try {
      const credential = await signInWithApple();
      await syncProfile(credential);
      router.push("/dashboard");
    } catch {
      toast({
        title: "Error",
        description: "No se pudo iniciar sesión con Apple.",
        variant: "destructive",
      });
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/">
            <span className="font-heading text-2xl font-bold">
              Stylo <span className="text-accent">AI</span>
            </span>
          </Link>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
          <Button
            variant="outline"
            className="w-full mb-3 h-12"
            onClick={handleGoogle}
          >
            Continuar con Google
          </Button>

          <Button
            variant="outline"
            className="w-full mb-3 h-12"
            onClick={handleApple}
          >
            Continuar con Apple
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">o</span>
            </div>
          </div>

          {isLogin ? (
            <form
              onSubmit={loginForm.handleSubmit(handleLogin)}
              className="space-y-4"
            >
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  {...loginForm.register("email")}
                />
                {loginForm.formState.errors.email && (
                  <p className="text-sm text-destructive mt-1">
                    {loginForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Contraseña"
                  {...loginForm.register("password")}
                />
                {loginForm.formState.errors.password && (
                  <p className="text-sm text-destructive mt-1">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full h-12">
                Iniciar sesión
              </Button>
            </form>
          ) : (
            <form
              onSubmit={registerForm.handleSubmit(handleRegister)}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Input
                    placeholder="Nombre"
                    {...registerForm.register("firstName")}
                  />
                  {registerForm.formState.errors.firstName && (
                    <p className="text-sm text-destructive mt-1">
                      {registerForm.formState.errors.firstName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Input
                    placeholder="Apellido"
                    {...registerForm.register("lastName")}
                  />
                  {registerForm.formState.errors.lastName && (
                    <p className="text-sm text-destructive mt-1">
                      {registerForm.formState.errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Email"
                  {...registerForm.register("email")}
                />
                {registerForm.formState.errors.email && (
                  <p className="text-sm text-destructive mt-1">
                    {registerForm.formState.errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <Input
                  type="password"
                  placeholder="Contraseña"
                  {...registerForm.register("password")}
                />
                {registerForm.formState.errors.password && (
                  <p className="text-sm text-destructive mt-1">
                    {registerForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full h-12">
                Crear cuenta
              </Button>
            </form>
          )}

          <p className="text-center text-sm text-muted-foreground mt-6">
            {isLogin ? "¿No tenés cuenta?" : "¿Ya tenés cuenta?"}{" "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-accent underline font-medium hover:text-accent/80"
            >
              {isLogin ? "Registrate" : "Iniciá sesión"}
            </button>
          </p>

          <p className="text-center text-xs text-muted-foreground mt-4">
            Al continuar, aceptás los{" "}
            <Link href="/legal/terms" className="underline">
              Términos
            </Link>{" "}
            y{" "}
            <Link href="/legal/privacy" className="underline">
              Política de Privacidad
            </Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}
