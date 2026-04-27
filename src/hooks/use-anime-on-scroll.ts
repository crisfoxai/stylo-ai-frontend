'use client';

import { useEffect, useRef, RefObject } from 'react';

interface AnimeScrollOptions {
  translateY?: [number, number];
  opacity?: [number, number];
  scale?: [number, number];
  duration?: number;
  delay?: number;
  easing?: string;
  staggerDelay?: number;
}

export function useAnimeOnScroll<T extends Element>(
  options: AnimeScrollOptions = {}
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const {
      translateY = [40, 0],
      opacity = [0, 1],
      scale,
      duration = 700,
      delay = 0,
      easing = 'easeOutExpo',
      staggerDelay = 100,
    } = options;

    const targets = el.querySelectorAll('[data-animate]');
    const animTargets = targets.length > 0 ? Array.from(targets) : [el];

    animTargets.forEach((t) => {
      const htmlEl = t as HTMLElement;
      htmlEl.style.opacity = String(opacity[0]);
      htmlEl.style.transform = `translateY(${translateY[0]}px)${scale ? ` scale(${scale[0]})` : ''}`;
    });

    const observer = new IntersectionObserver(
      async (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const { animate, stagger } = await import('animejs');

            if (scale) {
              animate(animTargets, {
                opacity: opacity[1],
                translateY: translateY[1],
                scale: scale[1],
                duration,
                easing,
                delay: animTargets.length > 1
                  ? stagger(staggerDelay, { start: delay })
                  : delay,
              });
            } else {
              animate(animTargets, {
                opacity: opacity[1],
                translateY: translateY[1],
                duration,
                easing,
                delay: animTargets.length > 1
                  ? stagger(staggerDelay, { start: delay })
                  : delay,
              });
            }

            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
