import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Precios",
  description:
    "Elige el plan perfecto para ti. Gratis para siempre o Premium por $7.99/mes con todas las funciones.",
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Pricing />
        <FAQ />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}
