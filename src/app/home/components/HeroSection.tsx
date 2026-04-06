'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Stat {
  value: string;
  numericEnd: number;
  suffix: string;
  label: string;
}

const STATS: Stat[] = [
  { value: '0', numericEnd: 285, suffix: '+', label: 'Vessels Optimized' },
  { value: '0', numericEnd: 24, suffix: '', label: 'Regulatory Bodies' },
  { value: '0', numericEnd: 96, suffix: '%', label: 'Compliance Rate' },
  { value: '0', numericEnd: 0, suffix: '', label: 'Critical Incidents' },
];

function useCountUp(end: number, duration: number = 1800, start: boolean = false) {
  const [count, setCount] = React.useState(0);
  useEffect(() => {
    if (!start) return;
    if (end === 0) { setCount(0); return; }
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
}

function StatItem({ stat, animate }: { stat: Stat; animate: boolean }) {
  const count = useCountUp(stat.numericEnd, 1800, animate);
  return (
    <div className="text-center md:text-left">
      <div className="flex items-baseline justify-center md:justify-start gap-0.5">
        <span className="stat-value font-display text-3xl md:text-4xl font-bold text-pearl">
          {stat.numericEnd === 0 ? '0' : count}
        </span>
        <span className="font-display text-2xl md:text-3xl font-bold text-vibrant-cyan">{stat.suffix}</span>
      </div>
      <p className="stat-label mt-1">{stat.label}</p>
    </div>
  );
}

export default function HeroSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = React.useState(false);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  // Staggered headline reveal
  useEffect(() => {
    const el = headlineRef.current;
    if (!el) return;
    const lines = el.querySelectorAll<HTMLElement>('.hero-line');
    lines.forEach((line, i) => {
      line.style.opacity = '0';
      line.style.transform = 'translateY(40px)';
      line.style.filter = 'blur(6px)';
      setTimeout(() => {
        line.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.8s ease';
        line.style.opacity = '1';
        line.style.transform = 'translateY(0)';
        line.style.filter = 'blur(0)';
      }, 200 + i * 180);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-16 overflow-hidden bg-deep-navy">
      {/* Horizontal rule grid lines */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[20, 40, 60, 80].map((pct) => (
          <div
            key={pct}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${pct}%`,
              background: 'linear-gradient(to right, transparent, rgba(71,85,105,0.15), transparent)',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Eyebrow */}
        <div className="hero-line mb-10 flex items-center justify-center gap-4">
          <span className="red-rule" />
          <span className="text-[0.65rem] tracking-[0.45em] uppercase font-semibold text-slate">
            Maritime Intelligence Platform
          </span>
          <span className="red-rule" />
        </div>

        {/* Giant Headline */}
        <div ref={headlineRef}>
          <h1 className="headline-hero text-[clamp(3.5rem,9vw,8.5rem)] font-display font-black text-pearl leading-[0.92] tracking-[-0.02em]">
            <span className="hero-line block">COMPLETE</span>
            <span className="hero-line block text-vibrant-cyan">VISIBILITY.</span>
            <span className="hero-line block">ZERO</span>
            <span className="hero-line block">DOUBT.</span>
          </h1>
        </div>

        {/* Sub-descriptor */}
        <p className="hero-line mt-10 max-w-2xl mx-auto text-slate text-base md:text-lg leading-relaxed font-light tracking-wide">
          We transform complex maritime regulations into actionable intelligence — 
          empowering fleet managers to navigate compliance with precision and confidence.
        </p>

        {/* CTA */}
        <div className="hero-line mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#resources" className="btn-primary">
            Get Compliance Kit
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v8M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#process" className="btn-ghost">
            Explore Methodology
          </a>
        </div>

        {/* Stat bar */}
        <div
          ref={statsRef}
          className="hero-line mt-20 pt-10 border-t border-[rgba(71,85,105,0.12)] grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-[rgba(71,85,105,0.12)]"
        >
          {STATS.map((stat, i) => (
            <div key={i} className="md:px-8 first:pl-0 last:pr-0">
              <StatItem stat={stat} animate={statsVisible} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[0.6rem] tracking-[0.4em] uppercase text-slate">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-slate to-transparent" />
      </div>
    </section>
  );
}