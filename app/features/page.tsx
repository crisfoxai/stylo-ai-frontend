import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Funcionalidades",
  description:
    "Escaneo con IA, outfits inteligentes, prueba virtual y más. Descubre todo lo que Stylo AI puede hacer por tu estilo.",
};

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Features />
        <HowItWorks />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}
