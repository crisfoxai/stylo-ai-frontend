"use client";

import { motion } from "framer-motion";
import { Sparkles, Cloud, Smile, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useRequireAuth } from "@/lib/hooks/use-require-auth";

const MOODS = ["Casual", "Formal", "Atrevido", "Relajado", "Energético"];
const EVENTS = ["Trabajo", "Cita", "Brunch", "Gym", "Fiesta", "Día libre"];

export default function RecommendationsPage() {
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
          <h1 className="font-heading text-2xl font-bold mb-6">
            Recomendaciones
          </h1>

          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Cloud className="w-5 h-5 text-accent" />
                <span className="text-sm text-muted-foreground">
                  22°C — Parcialmente nublado
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Smile className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Mood</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {MOODS.map((mood) => (
                    <Badge
                      key={mood}
                      variant="outline"
                      className="cursor-pointer hover:bg-accent hover:text-white transition-colors"
                    >
                      {mood}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Evento</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {EVENTS.map((event) => (
                    <Badge
                      key={event}
                      variant="outline"
                      className="cursor-pointer hover:bg-accent hover:text-white transition-colors"
                    >
                      {event}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full">
                <Sparkles className="w-4 h-4 mr-2" />
                Generar outfit
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-12 text-center">
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">
                  Generá tu primer outfit
                </h3>
                <p className="text-muted-foreground text-sm max-w-md">
                  Seleccioná mood y evento, luego tocá &quot;Generar outfit&quot; para recibir combinaciones personalizadas.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
