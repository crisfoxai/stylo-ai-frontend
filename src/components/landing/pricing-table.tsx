'use client';

import { useEffect, useRef, useState } from 'react';

const PLANS = [
  {
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    features: ['100 prendas', '1 outfit/día', 'Sin try-on'],
    cta: 'Empezar gratis',
    popular: false,
  },
  {
    name: 'Stylist',
    monthlyPrice: 5.99,
    annualPrice: 4.49,
    features: ['Armario ilimitado', 'Outfits ilimitados', 'Chat AI (30 msgs)', 'Planner semanal'],
    cta: 'Elegir plan',
    popular: false,
  },
  {
    name: 'Pro',
    monthlyPrice: 11.99,
    annualPrice: 8.99,
    features: ['Todo Stylist', '20 try-ons/mes', 'Chat ilimitado', 'Analytics completo'],
    cta: 'Elegir plan',
    popular: true,
  },
  {
    name: 'Pro Unlimited',
    monthlyPrice: 19.99,
    annualPrice: 14.99,
    features: ['Todo Pro', 'Try-on ilimitado', 'Prioridad de generación', 'Exportar guardarropa'],
    cta: 'Elegir plan',
    popular: false,
  },
];

function PriceDisplay({ price, isAnnual }: { price: number; isAnnual: boolean }) {
  const [displayed, setDisplayed] = useState(price);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { setDisplayed(price); return; }

    let cancelled = false;
    (async () => {
      const { animate } = await import('animejs');
      const obj = { value: displayed };
      animate(obj, {
        value: price,
        duration: 400,
        easing: 'easeOutExpo',
        onUpdate: () => { if (!cancelled) setDisplayed(Math.round(obj.value * 100) / 100); },
      });
    })();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price]);

  return <span>${displayed === 0 ? '0' : displayed.toFixed(2)}</span>;
}

export function PricingTable() {
  const [isAnnual, setIsAnnual] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = grid.querySelectorAll('[data-plan]');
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
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="precios" ref={sectionRef} className="bg-[#0A0A0A] py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-3">
            Precios
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] mb-8">
            Elegí tu plan
          </h2>

          {/* Toggle mensual/anual */}
          <div className="inline-flex items-center gap-3 bg-[#141414] border border-[#222222] rounded-xl p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                !isAnnual ? 'bg-[#C9A96E] text-[#0A0A0A]' : 'text-[#999999] hover:text-[#F5F5F5]'
              }`}
            >
              Mensual
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isAnnual ? 'bg-[#C9A96E] text-[#0A0A0A]' : 'text-[#999999] hover:text-[#F5F5F5]'
              }`}
            >
              Anual
              {/* Inline style hardcoded — garantiza contraste independiente del toggle state */}
              <span
                className="ml-1.5 text-xs px-1.5 py-0.5 rounded-full"
                style={{ backgroundColor: '#C9A96E', color: '#0A0A0A' }}
              >
                -25%
              </span>
            </button>
          </div>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              data-plan
              className={`relative flex flex-col bg-[#141414] rounded-2xl p-6 border transition-all duration-300 ${
                plan.popular
                  ? 'border-transparent'
                  : 'border-[#222222] hover:border-[#444444]'
              }`}
            >
              {/* Shimmer border for Pro */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-2xl p-px overflow-hidden">
                  <div className="absolute inset-0 shimmer-border rounded-2xl" />
                  <div className="relative h-full w-full bg-[#141414] rounded-2xl" />
                </div>
              )}

              <div className="relative z-10 flex flex-col h-full">
                {plan.popular && (
                  /* Inline style hardcoded — contraste garantizado sin riesgo de override */
                  <div
                    className="absolute -top-3 right-4 text-xs font-bold px-3 py-1 rounded-full"
                    style={{ backgroundColor: '#C9A96E', color: '#0A0A0A' }}
                  >
                    Más popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-[#F5F5F5] font-semibold text-lg mb-4">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-[#F5F5F5]">
                      <PriceDisplay
                        price={isAnnual ? plan.annualPrice : plan.monthlyPrice}
                        isAnnual={isAnnual}
                      />
                    </span>
                    <span className="text-[#999999] text-sm">/mes</span>
                  </div>
                  {isAnnual && plan.monthlyPrice > 0 && (
                    <p className="text-[#999999] text-xs mt-1 line-through">
                      ${plan.monthlyPrice.toFixed(2)}/mes
                    </p>
                  )}
                </div>

                <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[#999999]">
                      <svg
                        className="w-4 h-4 text-[#C9A96E] flex-shrink-0 mt-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#waitlist"
                  className={`w-full py-3 rounded-lg text-sm font-semibold text-center transition-all duration-200 ${
                    plan.popular
                      ? 'bg-[#C9A96E] text-[#0A0A0A] hover:bg-[#E8D5B0]'
                      : 'border border-[#333333] text-[#F5F5F5] hover:border-[#C9A96E]/40 hover:text-[#C9A96E]'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
