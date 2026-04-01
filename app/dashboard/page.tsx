"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScanLine, Shirt, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRequireAuth } from "@/lib/hooks/use-require-auth";
import { getGreeting } from "@/lib/utils";

const quickActions = [
  { icon: ScanLine, label: "Escanear prenda", href: "/wardrobe" },
  { icon: Sparkles, label: "Nuevo outfit", href: "/recommendations" },
  { icon: Shirt, label: "Mi guardarropa", href: "/wardrobe" },
  { icon: Heart, label: "Favoritos", href: "/favorites" },
];

export default function DashboardPage() {
  const { user, loading } = useRequireAuth();

  if (loading || !user) {
    return null;
  }
  const greeting = getGreeting();
  const displayName = user?.displayName || user?.email?.split("@")[0] || "Usuario";

  return (
    <main className="min-h-screen bg-background">
      <div className="container py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-heading text-2xl font-bold">
                {greeting}, {displayName}
              </h1>
              <p className="text-muted-foreground text-sm">
                ¿Qué te ponés hoy?
              </p>
            </div>
            <Link href="/settings">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold">
                {displayName.charAt(0).toUpperCase()}
              </div>
            </Link>
          </div>

          <Card className="mb-8 overflow-hidden">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center gap-4 py-8">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-accent" />
                </div>
                <h2 className="font-heading text-xl font-semibold">
                  Outfit del día
                </h2>
                <p className="text-muted-foreground text-sm max-w-md">
                  Escaneá tus primeras prendas para recibir recomendaciones personalizadas de outfits.
                </p>
                <Button asChild>
                  <Link href="/wardrobe">Empezar a escanear</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Card className="hover:shadow-card-hover transition-shadow h-full">
                  <CardContent className="p-4 flex flex-col items-center gap-3 text-center">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <action.icon className="w-6 h-6 text-accent" />
                    </div>
                    <span className="text-sm font-medium">{action.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-lg">
              Guardarropa reciente
            </h2>
            <Link
              href="/wardrobe"
              className="text-sm text-accent underline hover:text-accent/80"
            >
              Ver todo
            </Link>
          </div>
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground text-sm">
                Aún no tenés prendas. Escaneá tu primera prenda para empezar.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
