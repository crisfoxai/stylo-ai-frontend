"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  Palette,
  CreditCard,
  Bell,
  Lock,
  Globe,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";

const SECTIONS = [
  {
    title: "Cuenta",
    items: [
      { icon: User, label: "Editar perfil", href: "#" },
      { icon: Lock, label: "Cambiar contraseña", href: "#" },
      { icon: Bell, label: "Notificaciones", href: "#" },
    ],
  },
  {
    title: "Mi Estilo",
    items: [
      { icon: Palette, label: "Editar preferencias de estilo", href: "#" },
      { icon: Palette, label: "Rehacer quiz de estilo", href: "#" },
    ],
  },
  {
    title: "Suscripción",
    items: [
      { icon: CreditCard, label: "Ver planes", href: "/pricing" },
      { icon: CreditCard, label: "Gestionar suscripción", href: "#" },
    ],
  },
  {
    title: "App",
    items: [{ icon: Globe, label: "Idioma", href: "#" }],
  },
];

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const displayName = user?.displayName || user?.email?.split("@")[0] || "Usuario";

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-2xl font-bold mb-6">
            Configuración
          </h1>

          <Card className="mb-6">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-xl">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold">{displayName}</p>
                <p className="text-sm text-muted-foreground">
                  {user?.email || "email@example.com"}
                </p>
              </div>
            </CardContent>
          </Card>

          {SECTIONS.map((section) => (
            <div key={section.title} className="mb-6">
              <h2 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                {section.title}
              </h2>
              <Card>
                <CardContent className="p-0 divide-y divide-border">
                  {section.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                        <span className="text-sm">{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </div>
          ))}

          <Button
            variant="outline"
            className="w-full text-destructive hover:text-destructive"
            onClick={handleSignOut}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar sesión
          </Button>

          <div className="text-center mt-8 space-y-1">
            <Link
              href="/legal/terms"
              className="text-xs text-muted-foreground hover:underline"
            >
              Términos de uso
            </Link>
            <span className="text-xs text-muted-foreground mx-2">·</span>
            <Link
              href="/legal/privacy"
              className="text-xs text-muted-foreground hover:underline"
            >
              Privacidad
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
