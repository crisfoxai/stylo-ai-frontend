'use client';

import { useEffect, useRef, useState } from 'react';

const STEPS = [
  {
    number: '01',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
    title: 'Fotografiá tus prendas',
    description: 'La IA clasifica automáticamente cada pieza: tipo, color, material y categoría. Sin etiquetas manuales.',
    mockupBg: 'from-[#1a1a2e] to-[#16213e]',
    mockupContent: (
      <div className="flex flex-col items-center justify-center h-full gap-3 p-4">
        <div className="relative">
          <div className="w-16 h-20 bg-[#2d2d44] rounded-lg flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C9A96E" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#C9A96E] flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
        </div>
        <div className="text-center">
          <p className="text-[#C9A96E] text-xs font-semibold">Camiseta casual</p>
          <p className="text-[#999999] text-[10px]">Algodón · Azul · Talle M</p>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    title: 'La IA arma tu look',
    description: 'Considerando el clima, la ocasión y tu estilo personal, Stylo genera combinaciones de tu propio guardarropa.',
    mockupBg: 'from-[#0f3460] to-[#16213e]',
    mockupContent: (
      <div className="flex flex-col gap-2 p-4 h-full justify-center">
        <p className="text-[#C9A96E] text-xs font-semibold">Outfit para hoy · Casual chic</p>
        {['Camisa azul', 'Chino beige', 'Sneakers'].map((item, i) => (
          <div key={i} className="flex items-center gap-2 bg-[#0A0A0A]/60 rounded-lg px-2 py-1.5">
            <div className="w-5 h-5 rounded bg-[#C9A96E]/20 flex items-center justify-center">
              <span className="text-[#C9A96E] text-[8px] font-bold">{i + 1}</span>
            </div>
            <span className="text-[#F5F5F5] text-[10px]">{item}</span>
          </div>
        ))}
        <div className="flex gap-1 mt-1">
          <span className="text-[9px] bg-[#C9A96E]/20 text-[#C9A96E] px-2 py-0.5 rounded-full">☀️ 22°C</span>
          <span className="text-[9px] bg-[#444]/40 text-[#999] px-2 py-0.5 rounded-full">Trabajo</span>
        </div>
      </div>
    ),
  },
  {
    number: '03',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Try-on virtual en segundos',
    description: 'Subí una foto tuya y probate cualquier prenda o look completo. Guardá los que más te gusten.',
    mockupBg: 'from-[#1a1a1a] to-[#0A0A0A]',
    mockupContent: (
      <div className="flex flex-col items-center justify-center gap-2 p-4 h-full">
        <div className="relative w-14 h-20 bg-gradient-to-b from-[#2d2d44] to-[#1a1a2e] rounded-lg overflow-hidden">
          <div className="absolute inset-0 flex flex-col items-center pt-2 gap-1">
            <div className="w-5 h-5 rounded-full bg-[#444]" />
            <div className="w-10 h-10 rounded bg-[#1a3a5c]" />
            <div className="w-8 h-5 rounded bg-[#2d2d44]" />
          </div>
          <div className="absolute inset-0 border-2 border-[#C9A96E]/40 rounded-lg" />
        </div>
        <span className="text-[10px] bg-[#C9A96E] text-[#0A0A0A] px-3 py-0.5 rounded-full font-semibold">
          ✓ Try-on listo
        </span>
      </div>
    ),
  },
];

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          if (prefersReduced) { setCount(target); return; }
          const { animate } = await import('animejs');
          const obj = { value: 0 };
          animate(obj, {
            value: target,
            duration: 1500,
            easing: 'easeOutExpo',
            onUpdate: () => setCount(Math.round(obj.value)),
          });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stepsEl = stepsRef.current;
    if (!section || !stepsEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const items = stepsEl.querySelectorAll('[data-step]');
    items.forEach((el) => {
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateY(40px)';
    });

    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting) {
          const { animate, stagger } = await import('animejs');
          animate(items, {
            opacity: [0, 1],
            translateY: [40, 0],
            duration: 700,
            delay: stagger(200),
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

  return (
    <section id="como-funciona" ref={sectionRef} className="bg-[#0A0A0A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-3">
            Cómo funciona
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5]">
            Tres pasos para transformar tu estilo
          </h2>
        </div>

        <div ref={stepsRef} className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div key={step.number} data-step className="flex flex-col gap-6">
              {/* Mockup */}
              <div
                className={`relative rounded-2xl bg-gradient-to-b ${step.mockupBg} overflow-hidden aspect-[3/4]`}
              >
                {step.mockupContent}
                {/* Number badge */}
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-[#0A0A0A]/80 border border-[#C9A96E]/30 flex items-center justify-center">
                  <span className="text-[#C9A96E] text-xs font-bold">{step.number}</span>
                </div>
              </div>

              {/* Copy */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="text-[#C9A96E]">{step.icon}</div>
                  <h3 className="text-[#F5F5F5] font-semibold text-lg">{step.title}</h3>
                </div>
                <p className="text-[#999999] text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats mini row */}
        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-[#222222] pt-12">
          {[
            { value: 500, suffix: 'K+', label: 'Prendas digitalizadas' },
            { value: 1200, suffix: 'K+', label: 'Outfits generados' },
            { value: 80, suffix: 'K+', label: 'Try-ons realizados' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl sm:text-5xl font-bold text-[#C9A96E]">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[#999999] text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
