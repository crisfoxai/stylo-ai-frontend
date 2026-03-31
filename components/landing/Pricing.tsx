"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PRICING_PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="section-padding">
      <div className="container max-w-4xl">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Precios
          </Badge>
          <h2 className="font-heading text-display-md font-bold text-balance">
            Simple, transparente, sin sorpresas
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card
                className={cn(
                  "h-full relative",
                  plan.highlighted &&
                    "border-accent bg-primary text-primary-foreground shadow-accent-glow"
                )}
              >
                {plan.badge && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {plan.badge}
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle className={cn(plan.highlighted && "text-primary-foreground")}>
                    {plan.name}
                  </CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold font-heading">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className={cn("text-sm", plan.highlighted ? "text-primary-foreground/70" : "text-muted-foreground")}>
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <CardDescription
                    className={cn(
                      plan.highlighted && "text-primary-foreground/70"
                    )}
                  >
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <ul className="space-y-3">
                    {plan.features.map((f) => (
                      <li key={f.text} className="flex items-start gap-3">
                        {f.included ? (
                          <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        ) : (
                          <X
                            className={cn(
                              "w-5 h-5 shrink-0 mt-0.5",
                              plan.highlighted
                                ? "text-primary-foreground/30"
                                : "text-muted-foreground/40"
                            )}
                          />
                        )}
                        <span
                          className={cn(
                            "text-sm",
                            !f.included &&
                              (plan.highlighted
                                ? "text-primary-foreground/40"
                                : "text-muted-foreground/60")
                          )}
                        >
                          {f.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.highlighted ? "secondary" : "default"}
                    className="w-full mt-4"
                    asChild
                  >
                    <Link href={plan.ctaHref}>{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Garantía de devolución de 30 días. Sin compromisos.
        </p>
      </div>
    </section>
  );
}
