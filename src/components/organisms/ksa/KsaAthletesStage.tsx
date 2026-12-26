'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { KSA_ATHLETES, KSA_FLAG_IMG } from '@/constants/ksaData';
import { resolveAssetSrc } from '@/lib/assets';

gsap.registerPlugin(ScrollTrigger);

const FW = 864;
const FH = 1152;
const SLICE = 3;
const SLIDE_MS = 8000;

export default function KsaAthletesStage() {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const athleteRefs = useRef<Array<HTMLImageElement | null>>([]);
  const flagRef = useRef<HTMLImageElement | null>(null);
  const state = useRef({ reveal: 0, amp: 0, t: 0 });
  const prevRef = useRef<number | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const runningRef = useRef(false);
  const reduceRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const img = new Image();
    img.src = resolveAssetSrc(KSA_FLAG_IMG);
    flagRef.current = img;

    const render = (_time: number, delta: number) => {
      const s = state.current;
      if (!img.complete || !img.naturalWidth) return;
      if (runningRef.current) s.t += delta / 1000;
      ctx.clearRect(0, 0, FW, FH);
      if (s.reveal <= 0.001) return;
      const half = (s.reveal * FW) / 2;
      const x0 = Math.max(0, Math.floor((FW / 2 - half) / SLICE) * SLICE);
      const x1 = Math.min(FW, FW / 2 + half);
      const lift = (1 - s.reveal) * 26;
      for (let x = x0; x < x1; x += SLICE) {
        const edge = 0.35 + 0.65 * (Math.abs(x - FW / 2) / (FW / 2));
        const phase = x * 0.012 - s.t * 2.2;
        const dy = s.amp * edge * (Math.sin(phase) + 0.4 * Math.sin(phase * 2.1 + 1)) + lift;
        ctx.drawImage(img, x, 0, SLICE, FH, x, dy, SLICE, FH);
      }
    };

    gsap.ticker.add(render);
    return () => gsap.ticker.remove(render);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = ScrollTrigger.create({
      trigger: stage,
      start: 'top 75%',
      end: 'bottom top',
      onEnter: () => setStarted(true),
      onToggle: (self) => {
        runningRef.current = self.isActive;
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    if (!started || reduceRef.current) return undefined;
    const id = window.setInterval(() => {
      if (runningRef.current) setActive((i) => (i + 1) % KSA_ATHLETES.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [started]);

  useEffect(() => {
    if (!started) return undefined;
    const s = state.current;
    const el = athleteRefs.current[active];
    const prevEl = prevRef.current === null ? null : athleteRefs.current[prevRef.current];
    if (!el) return undefined;

    const offset = KSA_ATHLETES[active].offsetY;
    tlRef.current?.kill();

    if (reduceRef.current) {
      athleteRefs.current.forEach(
        (a, i) =>
          a &&
          gsap.set(a, {
            autoAlpha: a === el ? 1 : 0,
            y: 0,
            yPercent: KSA_ATHLETES[i].offsetY,
            scale: 1,
          })
      );
      s.reveal = 1;
      s.amp = 0;
      prevRef.current = active;
      return undefined;
    }

    const tl = gsap.timeline();
    tlRef.current = tl;

    if (prevEl && prevEl !== el) {
      tl.to(prevEl, { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in' }, 0).to(
        s,
        { reveal: 0, amp: 0, duration: 0.6, ease: 'power2.in' },
        0
      );
    }
    const t0 = prevEl && prevEl !== el ? 0.55 : 0;
    tl.fromTo(
      el,
      { autoAlpha: 0, y: 48, yPercent: offset, scale: 0.96 },
      { autoAlpha: 1, y: 0, yPercent: offset, scale: 1, duration: 1.1, ease: 'power3.out' },
      t0
    )
      .to(s, { reveal: 1, duration: 1.8, ease: 'power2.out' }, t0 + 0.8)
      .to(s, { amp: 7, duration: 2.4, ease: 'sine.inOut' }, t0 + 1.5);

    prevRef.current = active;
    return () => {
      tl.kill();
    };
  }, [active, started]);

  return (
    <div ref={stageRef} className="lg:col-span-7">
      <div
        className="relative mx-auto aspect-[3/4] w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[520px]"
        role="img"
        aria-label={`${KSA_ATHLETES[active].name} athlete in front of the Saudi flag`}
      >
        <canvas
          ref={canvasRef}
          width={FW}
          height={FH}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        {KSA_ATHLETES.map((a, i) => (
          <img
            key={a.id}
            ref={(el) => {
              athleteRefs.current[i] = el;
            }}
            src={resolveAssetSrc(a.src)}
            alt=""
            style={{ visibility: 'hidden', opacity: 0 }}
            className="absolute inset-0 h-full w-full object-contain"
          />
        ))}
      </div>
    </div>
  );
}
