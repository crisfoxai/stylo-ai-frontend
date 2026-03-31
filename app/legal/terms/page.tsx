import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Términos y condiciones de uso de Stylo AI.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container max-w-3xl prose prose-neutral">
          <h1>Términos de uso</h1>
          <p className="text-muted-foreground">Última actualización: 30 de marzo de 2026</p>
          <h2>1. Aceptación de los términos</h2>
          <p>Al acceder y utilizar Stylo AI, aceptas estos términos de uso en su totalidad.</p>
          <h2>2. Descripción del servicio</h2>
          <p>Stylo AI es una plataforma de moda asistida por inteligencia artificial que permite escanear prendas, organizar guardarropas y recibir recomendaciones de outfits.</p>
          <h2>3. Cuentas de usuario</h2>
          <p>Para usar ciertas funciones deberás crear una cuenta. Eres responsable de mantener la confidencialidad de tus credenciales.</p>
          <h2>4. Uso aceptable</h2>
          <p>No deberás usar el servicio para fines ilegales ni intentar acceder sin autorización a sistemas o datos de otros usuarios.</p>
          <h2>5. Propiedad intelectual</h2>
          <p>Todo el contenido, código y diseño de Stylo AI es propiedad de Stylo AI. Las imágenes que subas siguen siendo de tu propiedad.</p>
          <h2>6. Contacto</h2>
          <p>Para consultas sobre estos términos, escribinos a <a href="mailto:legal@styloai.app">legal@styloai.app</a>.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
