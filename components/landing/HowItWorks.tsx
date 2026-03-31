"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-muted">
      <div className="container">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Cómo funciona
          </Badge>
          <h2 className="font-heading text-display-md font-bold text-balance">
            De armario caótico a looks perfectos en 3 pasos
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 relative">
          <div className="hidden lg:block absolute top-12 left-[20%] right-[20%] h-px border-t-2 border-dashed border-accent/30" />

          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative text-center lg:text-left"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent text-white font-heading font-bold text-xl mb-6 relative z-10">
                {step.number}
              </div>
              <h3 className="font-heading font-semibold text-xl mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
