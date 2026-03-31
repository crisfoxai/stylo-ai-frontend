import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Política de privacidad y protección de datos de Stylo AI.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container max-w-3xl prose prose-neutral">
          <h1>Política de privacidad</h1>
          <p className="text-muted-foreground">Última actualización: 30 de marzo de 2026</p>
          <h2>1. Información que recopilamos</h2>
          <p>Recopilamos la información que nos proporcionas al crear una cuenta (email, nombre) y las imágenes de prendas que escaneas.</p>
          <h2>2. Uso de la información</h2>
          <p>Usamos tu información para proveer el servicio, personalizar recomendaciones y mejorar nuestros modelos de IA.</p>
          <h2>3. Almacenamiento y seguridad</h2>
          <p>Tus datos se almacenan de forma cifrada. Las imágenes se procesan y eliminan del pipeline tras su análisis.</p>
          <h2>4. Compartición de datos</h2>
          <p>No compartimos tu información personal con terceros, excepto proveedores de infraestructura necesarios para el funcionamiento del servicio.</p>
          <h2>5. Tus derechos</h2>
          <p>Podés solicitar la eliminación de tu cuenta y todos tus datos en cualquier momento desde la configuración de la app.</p>
          <h2>6. Contacto</h2>
          <p>Para consultas de privacidad: <a href="mailto:privacy@styloai.app">privacy@styloai.app</a>.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
