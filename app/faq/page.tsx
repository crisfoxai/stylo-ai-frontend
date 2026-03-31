import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { FAQ } from "@/components/landing/FAQ";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Preguntas Frecuentes",
  description:
    "Respuestas a las preguntas más comunes sobre Stylo AI, nuestra app de moda con inteligencia artificial.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
