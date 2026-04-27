'use client';

import { useState, useRef, FormEvent } from 'react';

export function CtaWaitlist() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const checkRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Ingresá un email válido.');
      return;
    }
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Error al registrar');
      setStatus('success');

      // Animate check icon
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && checkRef.current) {
        const { animate } = await import('animejs');
        animate(checkRef.current, {
          scale: [0, 1.2, 1],
          rotate: [0, 15, 0],
          opacity: [0, 1],
          duration: 600,
          easing: 'spring(1, 80, 10, 0)',
        });
      }
    } catch {
      setStatus('error');
      setErrorMsg('Algo salió mal. Intentá de nuevo.');
    }
  };

  return (
    <section id="waitlist" className="relative py-24 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a120a] via-[#0A0A0A] to-[#0a0a1a]" />
      <div className="absolute inset-0 bg-[#C9A96E]/5 backdrop-blur-3xl" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-4">
          Acceso anticipado
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-4">
          Sé de los primeros en probar Stylo AI
        </h2>
        <p className="text-[#999999] text-lg mb-10">
          Acceso anticipado · Precio de lanzamiento · Sin compromiso
        </p>

        {status === 'success' ? (
          <div className="flex flex-col items-center gap-4">
            <div
              ref={checkRef}
              className="w-16 h-16 rounded-full bg-[#C9A96E]/20 border-2 border-[#C9A96E] flex items-center justify-center"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C9A96E"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="text-[#F5F5F5] font-semibold text-xl">¡Estás en la lista!</p>
            <p className="text-[#999999]">
              Te avisamos cuando Stylo AI esté listo para vos.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-[#141414] border border-[#333333] text-[#F5F5F5] placeholder-[#666666] focus:outline-none focus:border-[#C9A96E] transition-colors duration-200 text-sm"
              disabled={status === 'loading'}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 rounded-lg bg-[#C9A96E] text-[#0A0A0A] font-bold text-sm hover:bg-[#E8D5B0] transition-colors duration-200 disabled:opacity-60 whitespace-nowrap"
            >
              {status === 'loading' ? 'Enviando...' : 'Quiero acceso anticipado'}
            </button>
          </form>
        )}

        {errorMsg && (
          <p className="mt-3 text-red-400 text-sm">{errorMsg}</p>
        )}
      </div>
    </section>
  );
}
