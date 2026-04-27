'use client';

import { useEffect, useRef } from 'react';

const FEATURES = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
    title: 'Tu ropa, siempre a mano',
    description: 'Fotografiá tus prendas y la IA las organiza sola. Sin categorías manuales ni planillas.',
    tag: 'Guardarropa digital',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    title: 'Un estilista personal, siempre disponible',
    description: 'Preguntale qué ponerte para cualquier ocasión. Conoce tu armario mejor que vos.',
    tag: 'AI Stylist',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Probate sin salir de casa',
    description: 'Superponemos cualquier prenda sobre tu foto. Antes de comprarlo, ya sabés si te queda.',
    tag: 'Virtual Try-On',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    title: 'Tu semana, planeada',
    description: 'La IA planifica tus outfits para toda la semana considerando el clima y tus eventos.',
    tag: 'Outfit planner',
  },
];

export function FeaturesGrid() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = grid.querySelectorAll('[data-card]');
    cards.forEach((c) => {
      (c as HTMLElement).style.opacity = '0';
      (c as HTMLElement).style.transform = 'translateY(30px)';
    });

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting) {
          const { animate, stagger } = await import('animejs');
          animate(cards, {
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 600,
            delay: stagger(100),
            easing: 'easeOutExpo',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleIconHover = async (iconEl: HTMLElement) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const { animate } = await import('animejs');
    animate(iconEl, {
      rotate: [0, 10],
      scale: [1, 1.2],
      duration: 300,
      easing: 'spring(1, 80, 10, 0)',
    });
  };

  const handleIconLeave = async (iconEl: HTMLElement) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const { animate } = await import('animejs');
    animate(iconEl, {
      rotate: 0,
      scale: 1,
      duration: 300,
      easing: 'easeOutExpo',
    });
  };

  return (
    <section ref={sectionRef} className="bg-[#0A0A0A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-3">
            Features
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5]">
            Las 4 razones para elegir Stylo
          </h2>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              data-card
              className="group relative bg-[#141414] rounded-2xl p-8 border border-[#222222] hover:border-[#C9A96E]/30 transition-all duration-300 hover:shadow-xl hover:shadow-[#C9A96E]/5 cursor-default"
            >
              <div
                className="inline-block mb-5 text-[#C9A96E]"
                onMouseEnter={(e) => handleIconHover(e.currentTarget)}
                onMouseLeave={(e) => handleIconLeave(e.currentTarget)}
              >
                {feature.icon}
              </div>
              <div className="mb-2">
                <span className="text-xs text-[#999999] uppercase tracking-wider font-medium">
                  {feature.tag}
                </span>
              </div>
              <h3 className="text-[#F5F5F5] text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-[#999999] text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
