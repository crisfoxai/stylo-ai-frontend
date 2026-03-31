import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { QueryProvider } from "@/components/providers/query-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import { Toaster } from "@/components/providers/toaster";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://styloai.app"),
  title: {
    default: "Stylo AI — Tu guardarropa, potenciado por IA",
    template: "%s | Stylo AI",
  },
  description:
    "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente. La app de moda con inteligencia artificial para tu estilo único.",
  keywords: [
    "moda IA",
    "armario virtual",
    "outfits inteligentes",
    "fashion AI",
    "guardarropa digital",
  ],
  authors: [{ name: "Stylo AI Team" }],
  creator: "Stylo AI",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://styloai.app",
    siteName: "Stylo AI",
    title: "Stylo AI — Tu guardarropa, potenciado por IA",
    description:
      "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stylo AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stylo AI — Tu guardarropa, potenciado por IA",
    description:
      "Escanea tu ropa, descubre outfits personalizados y prueba looks virtualmente.",
    images: ["/images/og-image.png"],
    creator: "@styloai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body>
        <QueryProvider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
