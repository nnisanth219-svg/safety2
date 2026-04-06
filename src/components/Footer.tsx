import React from 'react';

export default function Footer() {
  const year = 2026;
  return (
    <footer className="border-t border-[rgba(71,85,105,0.12)] py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex items-center gap-4">
            <div className="w-5 h-5 bg-vibrant-cyan flex items-center justify-center flex-shrink-0">
              <svg width="10" height="10" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="2" stroke="#0A0E27" strokeWidth="1.5"/>
                <circle cx="7" cy="7" r="5" stroke="#0A0E27" strokeWidth="1" strokeDasharray="2 2"/>
              </svg>
            </div>
            <span className="font-display text-pearl-dim text-xs tracking-[0.25em] uppercase font-bold">VISION</span>
            <span className="text-slate text-xs">·</span>
            <span className="text-slate text-xs tracking-wider">© {year} Vision Maritime Intelligence</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8">
            <a href="#process" className="text-slate hover:text-pearl transition-colors text-xs tracking-widest uppercase font-medium">Methodology</a>
            <a href="#resources" className="text-slate hover:text-pearl transition-colors text-xs tracking-widest uppercase font-medium">Resources</a>
            <a href="#" className="text-slate hover:text-pearl transition-colors text-xs tracking-widest uppercase font-medium">Privacy</a>
            <a href="#" className="text-slate hover:text-pearl transition-colors text-xs tracking-widest uppercase font-medium">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}