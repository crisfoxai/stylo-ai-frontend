import { ScanLine, Sparkles, Shirt, Brain } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Cómo funciona", href: "#how-it-works" },
  { label: "Precios", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  badge?: string;
}

export const FEATURES: Feature[] = [
  {
    icon: ScanLine,
    title: "Escaneo con IA",
    description:
      "Fotografía tus prendas y la IA las cataloga, identifica colores y materiales automáticamente.",
  },
  {
    icon: Sparkles,
    title: "Outfits inteligentes",
    description:
      "Recibe sugerencias de outfits personalizadas según el clima, ocasión y tu estilo personal.",
  },
  {
    icon: Shirt,
    title: "Prueba virtual",
    description:
      "Combina prendas virtualmente antes de vestirte. Visualiza el look completo en segundos.",
    badge: "Próximamente",
  },
  {
    icon: Brain,
    title: "Aprende contigo",
    description:
      "Cuanto más la usas, más te conoce. La IA mejora sus sugerencias con cada interacción.",
  },
];

export interface Step {
  number: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Escanea tu ropa",
    description:
      "Abre la app, apunta la cámara a tus prendas y deja que la IA haga el trabajo de catalogar todo tu armario.",
  },
  {
    number: "02",
    title: "Pide tu outfit",
    description:
      "Dile a Stylo qué tienes planeado —una cita, el trabajo, el gym— y recibirás combinaciones perfectas al instante.",
  },
  {
    number: "03",
    title: "Sal con estilo",
    description:
      "Confirma el look, ponlo a prueba virtualmente y sal de casa con seguridad sabiendo que vas impecable.",
  },
];

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: PricingFeature[];
  cta: string;
  ctaHref: string;
  highlighted: boolean;
  badge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Free",
    price: "$0",
    description: "Perfecto para probar Stylo AI y organizar tu guardarropa.",
    features: [
      { text: "Hasta 20 prendas escaneadas", included: true },
      { text: "3 sugerencias de outfit por día", included: true },
      { text: "Catálogo básico de colores", included: true },
      { text: "Prueba virtual", included: false },
      { text: "Aprendizaje personalizado", included: false },
      { text: "Soporte prioritario", included: false },
    ],
    cta: "Empezar gratis",
    ctaHref: "/waitlist",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "$7.99",
    period: "/mes",
    description: "Para quienes quieren sacar el máximo partido a su estilo.",
    features: [
      { text: "Prendas ilimitadas", included: true },
      { text: "Outfits ilimitados con IA", included: true },
      { text: "Catálogo avanzado (materiales, temporada, ocasión)", included: true },
      { text: "Prueba virtual de looks", included: true },
      { text: "IA que aprende tu estilo", included: true },
      { text: "Soporte prioritario", included: true },
    ],
    cta: "Unirse a la lista",
    ctaHref: "/waitlist",
    highlighted: true,
    badge: "Más popular",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "¿Cuándo estará disponible Stylo AI?",
    answer:
      "Estamos en beta cerrada. Únete a la lista de espera para ser de los primeros en acceder cuando lancemos.",
  },
  {
    question: "¿En qué plataformas estará disponible?",
    answer:
      "Lanzamos en iOS y Android simultáneamente. La versión web estará disponible en una segunda fase.",
  },
  {
    question: "¿Cómo funciona el escaneo con IA?",
    answer:
      "La cámara de tu teléfono captura la prenda, y nuestro modelo de visión artificial identifica tipo, color, patrón y material con más del 95% de precisión.",
  },
  {
    question: "¿Mis fotos de ropa son privadas?",
    answer:
      "Totalmente. Tus imágenes se procesan de forma cifrada y nunca se comparten con terceros. Puedes eliminar tu cuenta y todos tus datos en cualquier momento.",
  },
  {
    question: "¿El plan gratuito tiene publicidad?",
    answer:
      "No. El plan gratuito es completamente libre de anuncios, simplemente tiene un límite en el número de funciones avanzadas.",
  },
  {
    question: "¿Puedo cancelar Premium en cualquier momento?",
    answer:
      "Sí. Cancelas cuando quieras desde la app, sin permanencia ni penalizaciones.",
  },
  {
    question: "¿La IA funciona para todos los estilos?",
    answer:
      "Sí. La IA aprende de tus preferencias y no impone un estilo concreto. Si eres minimalista, streetwear o clásico, se adapta a ti.",
  },
  {
    question: "¿Cómo de precisa es la prueba virtual?",
    answer:
      "La prueba virtual usa tu silueta para superponer las prendas. En fase beta tiene una precisión visual del ~85%, que mejoramos continuamente.",
  },
];

export const FOOTER_LINKS = {
  producto: [
    { label: "Funcionalidades", href: "#features" },
    { label: "Cómo funciona", href: "#how-it-works" },
    { label: "Precios", href: "/pricing" },
  ],
  legal: [
    { label: "Términos de uso", href: "/legal/terms" },
    { label: "Política de privacidad", href: "/legal/privacy" },
  ],
  empresa: [
    { label: "Sobre nosotros", href: "#" },
    { label: "Contacto", href: "mailto:hello@styloai.app" },
  ],
};
