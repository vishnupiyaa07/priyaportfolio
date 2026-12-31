import { useEffect, useRef, useState } from 'react';
import { useIsTouch, useReducedMotion } from '@/hooks/usePortfolio';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (touch || reduced) return;
    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const target = e.target as HTMLElement | null;
      setHovering(!!target?.closest('button, a, input, textarea, [role="button"]'));
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x - 3}px, ${pos.y - 3}px)`;
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x - 18}px, ${ring.y - 18}px)`;
      }
    };

    window.addEventListener('mousemove', onMove);
    loop();
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [touch, reduced]);

  if (touch || reduced) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-grad"
      />
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border transition-[width,height,background-color] duration-200"
        style={{
          borderColor: hovering ? 'rgba(139, 92, 246, 0.8)' : 'rgba(59, 130, 246, 0.4)',
          background: hovering ? 'rgba(139, 92, 246, 0.08)' : 'transparent',
        }}
      />
    </>
  );
}
