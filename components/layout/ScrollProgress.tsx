'use client';

import { useState, useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    function handleScroll() {
      if (rafId.current) cancelAnimationFrame(rafId.current);

      rafId.current = requestAnimationFrame(() => {
        const { scrollTop, scrollHeight, clientHeight } =
          document.documentElement;
        const total = scrollHeight - clientHeight;

        if (total <= 0) {
          setScrollPercent(0);
          return;
        }

        setScrollPercent((scrollTop / total) * 100);
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 z-[60] h-0.5 w-full"
      style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
    >
      <div
        className="h-full w-full origin-left"
        style={{
          background:
            'linear-gradient(to right, #3b82f6, #a855f7, #06b6d4)',
          transform: `scaleX(${scrollPercent / 100})`,
          transition: 'transform 0.1s ease-out',
        }}
      />
    </div>
  );
}
