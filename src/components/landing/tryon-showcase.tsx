'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';

const LOOKS = [
  {
    id: 1,
    label: 'Look casual',
    desc: 'Jeans + remera blanca + sneakers',
    url: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 2,
    label: 'Look oficina',
    desc: 'Pantalón negro + blusa + saco',
    url: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 3,
    label: 'Weekend vibes',
    desc: 'Jogger + hoodie + zapatillas',
    url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 4,
    label: 'Salida nocturna',
    desc: 'Vestido midi + sandalias',
    url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop',
  },
  {
    id: 5,
    label: 'Streetwear',
    desc: 'Cargo pants + crop top + chunky sneakers',
    url: 'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=600&q=80&auto=format&fit=crop',
  },
];

function TypewriterText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { setDisplayed(text); return; }

    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span>{displayed}</span>;
}

export function TryOnShowcase() {
  // `displayed` = currently shown look (bottom layer)
  // `incoming` = next look being revealed via scan line (top layer)
  const [displayed, setDisplayed] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const transitioning = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Clip-path scan line: reveal `incoming` look from top → bottom in 600ms
  const goTo = useCallback(
    async (nextIndex: number) => {
      if (nextIndex === displayed || transitioning.current) return;
      transitioning.current = true;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Stage incoming look (hidden behind clip-path)
      setIncoming(nextIndex);

      // Wait one tick for React to render the incoming layer
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

      const overlay = overlayRef.current;

      if (!prefersReduced && overlay) {
        const { animate, set } = await import('animejs');

        // Start: fully hidden (clip from top = scan line before reveal)
        set(overlay, { clipPath: 'inset(0% 0% 100% 0%)' });

        // Animate: scan line sweeps top → bottom (100% → 0% clipped from bottom)
        await new Promise<void>((resolve) => {
          animate(overlay, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 600,
            easing: 'easeInOutQuart',
            onComplete: () => resolve(),
          });
        });
      }

      // Commit: incoming becomes displayed, overlay resets
      setDisplayed(nextIndex);
      setIncoming(null);
      transitioning.current = false;

      // Reset overlay clip-path for next use
      if (overlay) {
        overlay.style.clipPath = '';
      }
    },
    [displayed]
  );

  // Autoplay
  useEffect(() => {
    if (!visible) return;
    autoPlayRef.current = setInterval(() => {
      const next = (displayed + 1) % LOOKS.length;
      goTo(next);
    }, 2500);
    return () => { if (autoPlayRef.current) clearInterval(autoPlayRef.current); };
  }, [visible, displayed, goTo]);

  // IntersectionObserver reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) { setVisible(true); observer.disconnect(); }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentLook = LOOKS[displayed];

  return (
    <section id="tryon" ref={sectionRef} className="bg-[#0A0A0A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-3">
            Try-On Virtual
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5]">
            Probate cada look antes de comprarlo
          </h2>
          <p className="mt-4 text-[#999999] text-lg max-w-2xl mx-auto">
            Seleccioná una prenda. La IA la superpone sobre tu foto en segundos. Cambiá outfits
            completos o pieza por pieza.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main image with scan line reveal */}
          <div className="relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#141414]">
              {/* Bottom layer: currently displayed look */}
              <div className="absolute inset-0">
                <Image
                  src={currentLook.url}
                  alt={currentLook.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  unoptimized
                  priority
                />
              </div>

              {/* Top layer: incoming look — revealed via clip-path scan line */}
              {incoming !== null && (
                <div ref={overlayRef} className="absolute inset-0" style={{ clipPath: 'inset(0% 0% 100% 0%)' }}>
                  <Image
                    src={LOOKS[incoming].url}
                    alt={LOOKS[incoming].label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    unoptimized
                  />
                </div>
              )}

              {/* Try-on overlay badge */}
              <div className="absolute top-4 right-4 bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#C9A96E]/30 rounded-lg px-3 py-2 z-10">
                <p className="text-[#C9A96E] text-xs font-semibold">✦ Virtual Try-On</p>
                <p className="text-[#999999] text-[10px]">Stylo AI</p>
              </div>
            </div>

            {/* Look label */}
            <div className="mt-4 min-h-[48px]">
              <p className="text-[#F5F5F5] font-semibold text-lg">
                <TypewriterText
                  key={`${currentLook.label}-${displayed}`}
                  text={`${currentLook.label} · ${currentLook.desc}`}
                />
              </p>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 mt-3">
              {LOOKS.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => goTo(i)}
                  className={`relative overflow-hidden rounded-lg flex-1 aspect-[3/4] transition-transform duration-200 ${
                    i === displayed
                      ? 'ring-2 ring-[#C9A96E] scale-105'
                      : 'opacity-60 hover:opacity-90 hover:scale-105'
                  }`}
                  aria-label={l.label}
                >
                  <Image
                    src={l.url}
                    alt={l.label}
                    fill
                    className="object-cover"
                    sizes="80px"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: copy + CTA */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              {[
                { icon: '📸', title: 'Subí tu foto', desc: 'Una selfie o foto de cuerpo entero es suficiente.' },
                { icon: '👗', title: 'Elegí una prenda', desc: 'De tu guardarropa o de cualquier tienda online.' },
                { icon: '✨', title: 'Mirá el resultado', desc: 'En segundos ves cómo te queda antes de comprarlo.' },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#222222] flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#F5F5F5] font-semibold">{item.title}</p>
                    <p className="text-[#999999] text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#waitlist"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#C9A96E] text-[#0A0A0A] font-bold text-base hover:bg-[#E8D5B0] transition-colors duration-200 shadow-lg shadow-[#C9A96E]/20 w-full sm:w-auto"
            >
              Probá con tu foto →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
