"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useRequireAuth } from "@/lib/hooks/use-require-auth";

const CATEGORIES = ["Todas", "Tops", "Bottoms", "Zapatos", "Accesorios", "Abrigos"];

export default function WardrobePage() {
  const { user, loading } = useRequireAuth();
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [searchQuery, setSearchQuery] = useState("");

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
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-heading text-2xl font-bold">Mi Guardarropa</h1>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Escanear
            </Button>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscá una prenda..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <Badge
                key={cat}
                variant={activeFilter === cat ? "default" : "outline"}
                className="cursor-pointer shrink-0"
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            {activeFilter !== "Todas"
              ? `0 prendas en "${activeFilter}"`
              : "0 prendas"}
          </p>

          <Card>
            <CardContent className="p-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                  <Plus className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">
                  ¡Empezá a escanear!
                </h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Fotografía tus prendas y la IA las organiza automáticamente por tipo, color y estilo.
                </p>
                <Button>Escanear primera prenda</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
