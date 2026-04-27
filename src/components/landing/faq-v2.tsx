'use client';

import { useState, useRef } from 'react';

const FAQS = [
  {
    q: '¿Qué tan preciso es el virtual try-on?',
    a: 'El try-on usa modelos de IA de última generación que logran resultados muy realistas. La precisión depende de la calidad de la foto y la prenda, pero en general el resultado es suficientemente fiel para tomar decisiones de compra.',
  },
  {
    q: '¿Mis fotos están seguras?',
    a: 'Sí. Tus fotos se procesan en servidores encriptados y nunca se comparten con terceros. Podés eliminar tu cuenta y todos los datos en cualquier momento desde la app.',
  },
  {
    q: '¿Funciona con cualquier tipo de ropa?',
    a: 'Funciona con la mayoría de prendas: remeras, pantalones, vestidos, sacos, zapatillas y accesorios. Las prendas con estampados muy complejos pueden tener resultados menos precisos.',
  },
  {
    q: '¿Puedo cancelar mi suscripción cuando quiera?',
    a: 'Sí, podés cancelar en cualquier momento desde la app. No hay contratos ni compromisos. Si cancelás en un plan anual, mantenés el acceso hasta el final del período pagado.',
  },
  {
    q: '¿Está disponible para iOS y Android?',
    a: 'Sí, Stylo AI está disponible para iPhone (iOS 15+) y Android (8.0+). También podés acceder desde el navegador en cualquier dispositivo.',
  },
];

export function FaqV2() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = async (index: number) => {
    const closing = openIndex === index;
    const prevIndex = openIndex;

    if (closing) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const { animate } = await import('animejs');

    // Close previous
    if (prevIndex !== null && contentRefs.current[prevIndex]) {
      animate(contentRefs.current[prevIndex]!, {
        height: 0,
        opacity: 0,
        duration: 300,
        easing: 'easeInOutQuad',
      });
    }

    // Open new
    if (!closing && contentRefs.current[index]) {
      const el = contentRefs.current[index]!;
      const targetHeight = el.scrollHeight;
      animate(el, {
        height: [0, targetHeight],
        opacity: [0, 1],
        duration: 350,
        easing: 'easeOutExpo',
      });
    }
  };

  return (
    <section className="bg-[#0A0A0A] py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#C9A96E] text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F5F5]">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-[#222222]">
          {FAQS.map((faq, i) => (
            <div key={i} className="py-5">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between gap-4 text-left"
              >
                <span className="text-[#F5F5F5] font-medium text-base">{faq.q}</span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border border-[#444444] flex items-center justify-center transition-transform duration-300 ${
                    openIndex === i ? 'rotate-45' : ''
                  }`}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#999999"
                    strokeWidth="2"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </span>
              </button>

              <div
                ref={(el) => { contentRefs.current[i] = el; }}
                className="overflow-hidden"
                style={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
              >
                <p className="text-[#999999] text-sm leading-relaxed pt-3 pb-1">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
