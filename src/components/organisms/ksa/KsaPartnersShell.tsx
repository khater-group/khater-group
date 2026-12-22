'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function KsaPartnersShell({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root, start: 'top 80%', once: true } })
        .from('.ksa-gold-line', { scaleX: 0, transformOrigin: '50% 50%', duration: 1.6, ease: 'power3.inOut' })
        .from('[data-badge]', { autoAlpha: 0, scale: 0.9, duration: 1, ease: 'power3.out' }, 0.4)
        .from('[data-reveal]', { autoAlpha: 0, duration: 1.2, ease: 'power2.out', stagger: 0.15 }, 0.7);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="ksa-partners"
      aria-labelledby="ksa-partners-title"
      className="ksa-mq relative isolate overflow-hidden bg-[#0b0b0c] text-white"
    >
      {children}
    </section>
  );
}
