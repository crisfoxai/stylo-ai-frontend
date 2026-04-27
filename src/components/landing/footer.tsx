import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#222222] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-[#F5F5F5]">
              Stylo <span className="text-[#C9A96E]">AI</span>
            </p>
            <p className="text-[#999999] text-sm mt-1">Tu guardarropa, reinventado.</p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-[#999999]">
            <Link href="/terms" className="hover:text-[#F5F5F5] transition-colors">
              Términos
            </Link>
            <Link href="/privacy" className="hover:text-[#F5F5F5] transition-colors">
              Privacidad
            </Link>
            <a
              href="https://instagram.com/styloai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F5F5] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@styloai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F5F5] transition-colors"
            >
              TikTok
            </a>
          </nav>

          <p className="text-[#999999] text-xs">
            © {new Date().getFullYear()} Stylo AI. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
