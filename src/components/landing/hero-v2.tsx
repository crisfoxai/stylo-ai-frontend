'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// TODO: set to true when Agustina delivers the Flutter screenshots to
//       public/images/landing/app-screens/
//       Expected files: screen-wardrobe.png, screen-outfit.png, screen-tryon.png, screen-chat.png
const FLUTTER_SCREENS_READY = false;

const SCREEN_CONFIGS = [
  {
    label: 'Guardarroba',
    imagePath: '/images/landing/app-screens/screen-wardrobe.png',
    placeholderLabel: 'Guardarropa',
  },
  {
    label: 'Outfit del día',
    imagePath: '/images/landing/app-screens/screen-outfit.png',
    placeholderLabel: 'Outfit del día',
  },
  {
    label: 'Virtual Try-On',
    imagePath: '/images/landing/app-screens/screen-tryon.png',
    placeholderLabel: 'Try-On',
  },
  {
    label: 'Chat IA',
    imagePath: '/images/landing/app-screens/screen-chat.png',
    placeholderLabel: 'AI Chat',
  },
];

function AppScreen({ config, active }: { config: typeof SCREEN_CONFIGS[0]; active: boolean }) {
  return (
    <div
      className="absolute inset-0 transition-opacity duration-500"
      style={{ opacity: active ? 1 : 0 }}
    >
      {FLUTTER_SCREENS_READY ? (
        /* TODO: swap placeholder below for real Flutter screenshot */
        <Image
          src={config.imagePath}
          alt={config.label}
          fill
          className="object-cover"
          sizes="300px"
        />
      ) : (
        /* Placeholder — remove when FLUTTER_SCREENS_READY = true */
        <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-4 bg-[#141414]">
          <div className="w-10 h-10 rounded-xl bg-[#222222] flex items-center justify-center">
            <span className="text-[#C9A96E] text-lg">✦</span>
          </div>
          <p className="text-[#C9A96E] text-xs font-semibold">{config.placeholderLabel}</p>
          <div className="w-full space-y-2">
            {[80, 60, 70].map((w, i) => (
              <div key={i} className="h-2 rounded-full bg-[#222222]" style={{ width: `${w}%` }} />
            ))}
          </div>
          {/* TODO: replace with <Image src={config.imagePath} fill ... /> */}
        </div>
      )}
    </div>
  );
}

const BADGES = ['✦ Virtual Try-On', 'IA Estilista', 'Guardarropa Digital'];

export function HeroV2() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const iPhoneScreensRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const [currentScreen, setCurrentScreen] = useState(0);

  // Copy animations (headline, subheadline, CTAs, badges)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cancelled = false;

    (async () => {
      const { animate, stagger } = await import('animejs');
      if (cancelled) return;

      const headline = headlineRef.current;
      if (headline) {
        const text = headline.textContent || '';
        headline.innerHTML = text
          .split('')
          .map((c) => `<span style="display:inline-block;opacity:0">${c === ' ' ? '&nbsp;' : c}</span>`)
          .join('');
        animate(headline.querySelectorAll('span'), {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 400,
          delay: stagger(30),
          easing: 'easeOutExpo',
        });
      }

      if (subRef.current) {
        animate(subRef.current, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 600,
          delay: 600,
          easing: 'easeOutExpo',
        });
      }

      if (ctaRef.current) {
        animate(ctaRef.current, {
          opacity: [0, 1],
          translateY: [20, 0],
          duration: 500,
          delay: 900,
          easing: 'easeOutExpo',
        });
      }

      if (badgesRef.current) {
        const badges = badgesRef.current.querySelectorAll('span');
        animate(badges, {
          opacity: [0, 1],
          translateY: [15, 0],
          duration: 400,
          delay: stagger(100, { start: 800 }),
          easing: 'easeOutExpo',
        });
      }
    })();

    return () => { cancelled = true; };
  }, []);

  // iPhone screen assembly — client-side only, after LCP.
  // The iPhone FRAME renders statically in SSR (always visible, LCP resolves against it).
  // Only the screen content area gets the spring entrance animation.
  useEffect(() => {
    const el = iPhoneScreensRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Set initial state post-hydration, then animate with spring
    // Use rAF so this runs after the browser has painted the static frame (LCP resolved)
    const raf = requestAnimationFrame(async () => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(16px) scale(0.96)';

      const { animate } = await import('animejs');
      animate(el, {
        opacity: [0, 1],
        translateY: [16, 0],
        scale: [0.96, 1],
        duration: 700,
        delay: 400,
        easing: 'spring(1, 80, 10, 0)',
      });
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  // Screen loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScreen((s) => (s + 1) % SCREEN_CONFIGS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-[#0A0A0A] flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="flex flex-col gap-6">
            <div ref={badgesRef} className="flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="opacity-0 text-xs px-3 py-1 rounded-full border border-[#C9A96E]/40 text-[#C9A96E] font-medium"
                >
                  {b}
                </span>
              ))}
            </div>

            <h1
              ref={headlineRef}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-tight"
            >
              Tu guardarropa. Reinventado por IA.
            </h1>

            <p
              ref={subRef}
              className="opacity-0 text-lg text-[#999999] leading-relaxed max-w-xl"
            >
              Stylo AI digitaliza tu ropa, te sugiere outfits perfectos cada día y te deja
              probarte cualquier prenda antes de comprarla.
            </p>

            <div ref={ctaRef} className="opacity-0 flex flex-col sm:flex-row gap-4">
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#C9A96E] text-[#0A0A0A] font-bold text-base hover:bg-[#E8D5B0] transition-colors duration-200 shadow-lg shadow-[#C9A96E]/20"
              >
                Unirse a la waitlist
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border border-[#222222] text-[#999999] hover:text-[#F5F5F5] hover:border-[#444444] transition-colors duration-200 text-base"
              >
                Ver cómo funciona ↓
              </a>
            </div>
          </div>

          {/* Right: iPhone mockup — frame renders STATIC in SSR for LCP */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-[260px] sm:w-[300px]">
              {/* Static iPhone frame — always visible, SSR-rendered, LCP target */}
              <div className="relative bg-[#1a1a1a] rounded-[3rem] border-2 border-[#333333] shadow-2xl shadow-black/60 overflow-hidden aspect-[9/19]">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1a1a1a] rounded-b-2xl z-10" />

                {/* Screen area — animated client-side post-LCP */}
                <div className="absolute inset-0 bg-[#141414] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex justify-between items-center px-6 pt-8 pb-2">
                    <span className="text-[#F5F5F5] text-[10px] font-semibold">9:41</span>
                    <div className="w-3 h-1.5 border border-[#F5F5F5]/60 rounded-sm">
                      <div className="w-2/3 h-full bg-[#F5F5F5]/60 rounded-sm" />
                    </div>
                  </div>
                  {/* App header */}
                  <div className="px-4 py-2 border-b border-[#222222]">
                    <p className="text-[#F5F5F5] text-xs font-bold">
                      Stylo <span className="text-[#C9A96E]">AI</span>
                    </p>
                  </div>

                  {/* Screen content — spring animation applied here, not on the whole frame */}
                  <div
                    ref={iPhoneScreensRef}
                    className="relative overflow-hidden"
                    style={{ height: 'calc(100% - 80px)' }}
                  >
                    {SCREEN_CONFIGS.map((cfg, i) => (
                      <AppScreen key={i} config={cfg} active={currentScreen === i} />
                    ))}
                  </div>

                  {/* Bottom nav dots */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
                    {SCREEN_CONFIGS.map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-full transition-all duration-300 ${
                          currentScreen === i
                            ? 'w-4 h-1.5 bg-[#C9A96E]'
                            : 'w-1.5 h-1.5 bg-[#444444]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Hardware buttons — static decorative */}
                <div className="absolute right-0 top-1/3 w-0.5 h-12 bg-[#444444] rounded-l" />
                <div className="absolute left-0 top-1/4 w-0.5 h-8 bg-[#444444] rounded-r" />
                <div className="absolute left-0 top-1/3 w-0.5 h-8 bg-[#444444] rounded-r" />
              </div>

              {/* Gold glow — purely decorative */}
              <div className="absolute inset-0 rounded-[3rem] bg-[#C9A96E]/5 blur-2xl -z-10 scale-110" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
