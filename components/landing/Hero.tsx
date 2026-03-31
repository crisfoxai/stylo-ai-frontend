"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 bg-hero-glow">
      <div className="container grid lg:grid-cols-2 gap-12 items-center py-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <Badge variant="outline" className="w-fit">
            Ahora en beta
          </Badge>

          <h1 className="font-heading text-display-xl font-extrabold text-balance">
            Tu guardarropa, potenciado por{" "}
            <span className="text-accent">IA</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl">
            Escanea tu ropa, descubre outfits personalizados y prueba looks
            virtualmente. La app de moda con inteligencia artificial para tu
            estilo único.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link href="/waitlist">Unirse gratis</Link>
            </Button>
            <Button variant="ghost" size="lg">
              Ver demo
            </Button>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-accent/20 border-2 border-background flex items-center justify-center text-xs font-medium text-accent"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">2,400+</span>{" "}
              early adopters
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative w-[280px] h-[560px] sm:w-[320px] sm:h-[640px] rounded-[3rem] bg-gradient-to-b from-primary to-primary/80 shadow-2xl border-4 border-primary/20 flex items-center justify-center">
            <div className="w-[90%] h-[95%] rounded-[2.5rem] bg-background flex flex-col items-center justify-center gap-4 p-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-accent font-heading">S</span>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                App preview
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
