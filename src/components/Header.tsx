'use client';

import React, { useState, useEffect } from 'react';


export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-deep-navy/95 backdrop-blur-md border-b border-[rgba(71,85,105,0.12)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group" aria-label="Vision home">
          <div className="w-7 h-7 bg-vibrant-cyan flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="2" stroke="#0A0E27" strokeWidth="1.5"/>
              <circle cx="7" cy="7" r="5" stroke="#0A0E27" strokeWidth="1" strokeDasharray="2 2"/>
            </svg>
          </div>
          <span
            className="font-display text-pearl font-bold tracking-[0.25em] text-sm uppercase"
          >
            VISION
          </span>
        </a>

        {/* Nav links — desktop */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#process" className="nav-link">Methodology</a>
          <a href="#resources" className="nav-link">Resources</a>
          <a href="#resources" className="btn-primary text-xs py-3 px-6">
            Compliance Kit
          </a>
        </div>

        {/* Mobile CTA only */}
        <a href="#resources" className="md:hidden btn-primary text-xs py-2.5 px-5">
          Get Kit
        </a>
      </div>
    </nav>
  );
}