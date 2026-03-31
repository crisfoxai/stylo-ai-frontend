import type { Metadata } from "next";
import { WaitlistForm } from "@/components/landing/WaitlistForm";

export const metadata: Metadata = {
  title: "Únete a la lista de espera",
  description:
    "Sé de los primeros en usar Stylo AI. Únete ahora y obtén acceso anticipado gratuito.",
};

export default function WaitlistPage() {
  return (
    <main>
      <WaitlistForm
        variant="standalone"
        heading="Únete a la lista de espera"
        subheading="Sé de los primeros en usar Stylo AI. Acceso anticipado gratuito para los primeros 5,000."
      />
    </main>
  );
}
