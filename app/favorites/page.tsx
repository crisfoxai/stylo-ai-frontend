"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useRequireAuth } from "@/lib/hooks/use-require-auth";

const FILTERS = ["Todos", "Esta semana", "Trabajo", "Casual", "Eventos"];

export default function FavoritesPage() {
  const { user, loading } = useRequireAuth();

  if (loading || !user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-heading text-2xl font-bold mb-6">Favoritos</h1>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
            {FILTERS.map((filter) => (
              <Badge
                key={filter}
                variant={filter === "Todos" ? "default" : "outline"}
                className="cursor-pointer shrink-0"
              >
                {filter}
              </Badge>
            ))}
          </div>

          <Card>
            <CardContent className="p-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">
                  Sin favoritos aún
                </h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Guardá outfits que te gusten tocando el corazón para acceder rápido a tus looks preferidos.
                </p>
                <Button asChild>
                  <Link href="/recommendations">Descubrir outfits</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
