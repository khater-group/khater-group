'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function KsaAboutShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const mm = gsap.matchMedia(root);
    const q = gsap.utils.selector(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 65%', once: true },
        defaults: { ease: 'power3.out' },
      });

      timeline
        .fromTo(
          q('[data-open]'),
          { clipPath: 'inset(50% 0 50% 0)' },
          { clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'clipPath', duration: 1.4, ease: 'power3.inOut' }
        )
        .from(q('[data-photo]'), { scale: 1.18, duration: 1.8, ease: 'power2.out' }, 0)
        .from(q('[data-copy]'), { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.1 }, 0.35)
        .from(q('[data-board]'), { autoAlpha: 0, y: 40, duration: 0.9 }, 1.0);

      q('[data-count]').forEach((el) => {
        const to = Number(el.getAttribute('data-to'));
        const from = Number(el.getAttribute('data-from'));
        const suffix = el.getAttribute('data-suffix') ?? '';
        const state = { n: from };
        el.textContent = `${from}${suffix}`;
        gsap.to(state, {
          n: to,
          duration: 2,
          ease: 'power2.out',
          snap: { n: 1 },
          scrollTrigger: { trigger: root, start: 'top 65%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(state.n)}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        q('[data-numeral-fill]'),
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom 55%', scrub: true },
        }
      );

      gsap.fromTo(
        q('[data-photo]'),
        { yPercent: -4 },
        { yPercent: 4, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } }
      );

      return () => {
        timeline.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="ksa-overview"
      aria-labelledby="ksa-about-title"
      className="relative overflow-hidden bg-white text-brand-black"
    >
      {children}
    </section>
  );
}
