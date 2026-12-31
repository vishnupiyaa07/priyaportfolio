import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { useIsTouch, useReducedMotion } from '@/hooks/usePortfolio';

export function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#22D3EE] mb-3">{kicker}</p>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>{title}</h2>
      <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-grad" />
    </div>
  );
}

export function Orb({ className, color }: { className?: string; color: string }) {
  return <div aria-hidden className={`orb absolute ${className ?? ''}`} style={{ background: color }} />;
}

export function MagneticButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'outline';
  className?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent) => {
    if (touch || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setOffset({
      x: (e.clientX - rect.left - rect.width / 2) * 0.18,
      y: (e.clientY - rect.top - rect.height / 2) * 0.18,
    });
  };

  const base =
    'inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm md:text-base font-medium transition-all duration-300 cursor-pointer select-none';
  const styles =
    variant === 'primary'
      ? 'text-white bg-grad shadow-lg shadow-blue-500/25 hover:shadow-violet-500/40 hover:brightness-110'
      : 'glass glow-card';
  const colorStyle = variant === 'outline' ? { color: 'var(--text)' } : undefined;

  const inner = (
    <div
      ref={ref}
      className={`${base} ${styles} ${className}`}
      style={{ ...colorStyle, transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}
        className="inline-block"
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className="inline-block">
      {inner}
    </button>
  );
}

export function TiltCard({
  children,
  className = '',
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const touch = useIsTouch();
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: MouseEvent) => {
    if (touch || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={`glass glow-card rounded-2xl ${className}`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.rx === 0 && tilt.ry === 0 ? 'transform 0.4s ease' : 'transform 0.08s ease',
      }}
    >
      {children}
    </div>
  );
}
