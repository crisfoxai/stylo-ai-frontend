"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useJoinWaitlist } from "@/lib/api";
import { waitlistSchema, type WaitlistFormData } from "@/lib/validations";
import { toast } from "@/components/ui/toast";

interface WaitlistFormProps {
  variant?: "inline" | "standalone";
  heading?: string;
  subheading?: string;
}

export function WaitlistForm({
  variant = "inline",
  heading = "Sé el primero en saberlo",
  subheading = "Únete a más de 2,400 personas que ya están en la lista. Acceso anticipado gratuito.",
}: WaitlistFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const joinWaitlist = useJoinWaitlist();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistFormData) => {
    try {
      await joinWaitlist.mutateAsync(data.email);
      setSubmitted(true);
    } catch {
      toast({
        title: "Error",
        description: "No pudimos registrar tu email. Intentá de nuevo.",
        variant: "destructive",
      });
    }
  };

  return (
    <section
      className={
        variant === "standalone"
          ? "min-h-screen flex items-center justify-center"
          : "section-padding bg-muted"
      }
    >
      <div className="container max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <CheckCircle className="w-16 h-16 text-accent" />
              <h3 className="font-heading text-2xl font-bold">
                ¡Perfecto! Te avisamos pronto.
              </h3>
              <p className="text-muted-foreground">
                Revisa tu email para la confirmación.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="font-heading text-display-md font-bold mb-4">
                {heading}
              </h2>
              <p className="text-muted-foreground mb-8">{subheading}</p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="tu@email.com"
                    {...register("email")}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1 text-left">
                      {errors.email.message}
                    </p>
                  )}
                </div>
                <Button
                  type="submit"
                  disabled={joinWaitlist.isPending}
                  className="shrink-0"
                >
                  {joinWaitlist.isPending ? "Enviando..." : "Unirme a la lista"}
                </Button>
              </form>

              <p className="text-xs text-muted-foreground mt-4">
                Sin spam. Solo te avisamos cuando lancemos.{" "}
                <a
                  href="/legal/privacy"
                  className="underline hover:text-accent"
                >
                  Privacidad
                </a>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
