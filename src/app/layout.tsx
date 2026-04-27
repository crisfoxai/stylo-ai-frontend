import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Providers } from './providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Stylo AI — Tu guardarropa reinventado por IA',
  description: 'Stylo AI digitaliza tu ropa, sugiere outfits perfectos y te deja probarte cualquier prenda antes de comprarla.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-[#0A0A0A] text-[#F5F5F5]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
