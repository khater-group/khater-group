'use client';

import { useEffect, useRef } from 'react';
import { KSA_COURTS } from '@/constants/ksaData';

const LINE_PX = 1.6;

export default function KsaPitchFloor() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const fit = () => {
      const { width, height } = svg.getBoundingClientRect();
      const wide = width / height >= 1.3;
      svg.setAttribute('preserveAspectRatio', wide ? 'xMidYMid slice' : 'xMidYMid meet');
      const scale =
        (wide ? Math.max(width / 200, height / 120) : Math.min(width / 200, height / 120)) || 1;
      svg.setAttribute('stroke-width', String(LINE_PX / scale));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  const court = KSA_COURTS[0];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 200 120"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
      stroke="#000000"
      strokeOpacity="0.18"
      strokeWidth="0.25"
      strokeLinecap="butt"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {court.lines.map((d) => (
        <path key={`${court.name}-${d}`} d={d} />
      ))}
    </svg>
  );
}
