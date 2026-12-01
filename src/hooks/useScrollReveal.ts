import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export interface RevealGroup {
  /** CSS selector of the element(s) that trigger the reveal when they enter the viewport. */
  container: string;
  /** Optional selector (inside each container) of the children to stagger. Omit to animate the container itself. */
  items?: string;
  stagger?: number;
  y?: number;
}

export function shouldSkipMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    new URLSearchParams(window.location.search).get('print') === 'true'
  );
}

/**
 * Scroll-reveal for every block, powered by IntersectionObserver so it can never get stuck hidden
 * (independent of layout shifts / late image loads). Items fade + rise with GSAP, once.
 */
export function useScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  groups: RevealGroup[],
  dependencies: unknown[] = []
) {
  useGSAP(
    () => {
      if (shouldSkipMotion() || !scopeRef.current) return;

      const observers: IntersectionObserver[] = [];

      groups.forEach(({ container, items, stagger = 0.07, y = 34 }) => {
        const containers = gsap.utils.toArray<HTMLElement>(container, scopeRef.current as HTMLElement);

        containers.forEach((el) => {
          const targets = items ? gsap.utils.toArray<HTMLElement>(el.querySelectorAll(items)) : [el];
          if (!targets.length) return;

          gsap.set(targets, { autoAlpha: 0, y });

          const io = new IntersectionObserver(
            (entries) => {
              if (!entries.some((entry) => entry.isIntersecting)) return;
              gsap.to(targets, {
                autoAlpha: 1,
                y: 0,
                duration: 0.72,
                stagger,
                ease: 'power3.out',
                clearProps: 'opacity,visibility,transform',
              });
              io.disconnect();
            },
            { threshold: 0, rootMargin: '0px 0px -6% 0px' }
          );
          io.observe(el);
          observers.push(io);
        });
      });

      return () => observers.forEach((io) => io.disconnect());
    },
    { scope: scopeRef, dependencies }
  );
}
