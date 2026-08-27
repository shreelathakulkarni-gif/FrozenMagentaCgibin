import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const ease = [0.16, 1, 0.3, 1] as const;

export function WordReveal({ children, className = '', delay = 0 }: { children: string; className?: string; delay?: number }) {
  return (
    <motion.span
      className={`inline-block ${className}`}
      initial={{ opacity: 0, y: '1.8vw', rotateX: -50 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay, duration: .72, ease }}
      style={{ transformOrigin: '50% 100%', perspective: 800 }}
    >
      {children}
    </motion.span>
  );
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-[.75vw]" style={{ color: light ? '#f7f1e7' : '#16263f' }}>
      <div
        className="grid place-items-center rounded-[.7vw]"
        style={{ width: '2.55vw', height: '2.55vw', minWidth: 25, minHeight: 25, background: light ? '#f6d36c' : '#16263f', color: light ? '#16263f' : '#f6d36c' }}
      >
        <span className="display-font text-[1.65vw] font-bold leading-none">i</span>
      </div>
      <span className="display-font text-[1.25vw] font-bold tracking-[-.04em]">Interview Simulator</span>
    </div>
  );
}

export function MicroLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className="micro-label" style={{ color: light ? '#a9c2bd' : '#187568' }}>{children}</div>;
}

export function PaperTag({ children, tone = 'mint' }: { children: ReactNode; tone?: 'mint' | 'gold' | 'ink' | 'coral' }) {
  const palette = {
    mint: { background: '#d9ebe5', color: '#17695f' },
    gold: { background: '#f6d36c', color: '#16263f' },
    ink: { background: '#16263f', color: '#f7f1e7' },
    coral: { background: '#f0d5cf', color: '#8f4035' },
  }[tone];
  return <span className="inline-flex items-center rounded-full px-[.8vw] py-[.42vw] text-[.72vw] font-bold" style={palette}>{children}</span>;
}

export function WindowChrome({ children, dark = false, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.25vw] border ${className}`} style={{ borderColor: dark ? 'rgba(247,241,231,.13)' : 'rgba(22,38,63,.13)', background: dark ? '#1c3150' : '#fbf8f0', boxShadow: '0 1.8vw 5vw rgba(23,47,59,.17)' }}>
      <div className="flex h-[2.7vw] items-center gap-[.45vw] border-b px-[1.05vw]" style={{ borderColor: dark ? 'rgba(247,241,231,.12)' : 'rgba(22,38,63,.1)', background: dark ? '#16263f' : '#f2ecdf' }}>
        <span className="h-[.55vw] w-[.55vw] rounded-full" style={{ minWidth: 5, minHeight: 5, background: '#b44e43' }} />
        <span className="h-[.55vw] w-[.55vw] rounded-full" style={{ minWidth: 5, minHeight: 5, background: '#f6d36c' }} />
        <span className="h-[.55vw] w-[.55vw] rounded-full" style={{ minWidth: 5, minHeight: 5, background: '#72c3b0' }} />
        <span className="mono ml-auto text-[.58vw]" style={{ color: dark ? '#8fa6aa' : '#899494' }}>INTERVIEW SIMULATOR</span>
      </div>
      {children}
    </div>
  );
}

export function MetricBar({ label, value, color = '#72c3b0', delay = 0 }: { label: string; value: number; color?: string; delay?: number }) {
  return (
    <div className="space-y-[.42vw]">
      <div className="flex justify-between text-[.72vw] font-semibold" style={{ color: '#596b70' }}>
        <span>{label}</span><span style={{ color: '#16263f' }}>{value}</span>
      </div>
      <div className="h-[.52vw] overflow-hidden rounded-full" style={{ background: '#e3e4d9' }}>
        <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ delay, duration: 1.05, ease }} style={{ background: color }} />
      </div>
    </div>
  );
}

export function Dots({ active = 1, total = 5 }: { active?: number; total?: number }) {
  return (
    <div className="flex items-center gap-[.45vw]">
      {Array.from({ length: total }).map((_, i) => (
        <motion.span key={i} className="block rounded-full" initial={{ scale: .4, opacity: .25 }} animate={{ scale: i === active ? 1.15 : 1, opacity: i <= active ? 1 : .32 }} transition={{ delay: .15 + i * .06, duration: .35, ease }} style={{ width: '0.55vw', height: '0.55vw', minWidth: 5, minHeight: 5, background: i === active ? '#f6d36c' : '#72c3b0' }} />
      ))}
    </div>
  );
}