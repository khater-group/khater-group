'use client';

import type { ReactNode } from 'react';

const NAV_HEIGHT = 88;

export default function KsaScrollButton({
  targetId,
  className = '',
  children,
}: {
  targetId?: string;
  className?: string;
  children: ReactNode;
}) {
  const handleClick = () => {
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(targetId);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
