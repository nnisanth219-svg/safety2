'use client';

import React, { useState, useRef, useEffect } from 'react';

interface Resource {
  id: string;
  title: string;
  description: string;
  meta: string;
  pages: string;
  tag: string;
}

const RESOURCES: Resource[] = [
  {
    id: 'regulatory',
    title: '2026 Regulatory Outlook',
    description:
      'Comprehensive analysis of upcoming regulatory changes across IMO, flag states, and major port authorities. Includes implementation timelines and strategic preparation guidance.',
    meta: 'Updated March 2026',
    pages: '127 pages',
    tag: 'Strategic Planning',
  },
  {
    id: 'digital',
    title: 'Digital Compliance Framework',
    description:
      'Step-by-step guide to implementing digital compliance systems, including API integrations, automated reporting, and real-time monitoring dashboards for modern fleets.',
    meta: 'Updated Feb 2026',
    pages: '89 pages',
    tag: 'Technology',
  },
  {
    id: 'risk',
    title: 'Fleet Risk Assessment Tool',
    description:
      'Interactive assessment platform that evaluates your fleet\'s compliance risk profile across multiple dimensions and provides prioritized action plans for risk mitigation.',
    meta: 'Interactive Platform',
    pages: 'Web tool',
    tag: 'Risk Management',
  },
];

function ResourceCard({ resource }: { resource: Resource }) {
  const [emailEntered, setEmailEntered] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className="resource-card p-6 md:p-8 flex flex-col h-full">
      {/* Tag */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-[0.6rem] tracking-[0.35em] uppercase text-vibrant-cyan font-semibold border border-vibrant-cyan/30 px-3 py-1">
          {resource.tag}
        </span>
        <div className="flex items-center gap-2 text-slate">
          <span className="text-[0.6rem] tracking-[0.2em] uppercase">{resource.pages}</span>
          <span className="text-[0.6rem]">·</span>
          <span className="text-[0.6rem] tracking-[0.2em] uppercase">{resource.meta}</span>
        </div>
      </div>

      <h3 className="font-display text-xl font-bold text-pearl mb-4 leading-tight">
        {resource.title}
      </h3>

      <p className="text-slate text-sm leading-relaxed font-light flex-1 mb-8">
        {resource.description}
      </p>

      {/* Preview rows — redacted */}
      <div className="mb-6 space-y-2 p-4 bg-deep-navy/60 border border-[rgba(71,85,105,0.08)]">
        {[70, 50, 80, 40].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-slate flex-shrink-0" />
            <div className="redacted" style={{ width: `${w + (i * 3)}%`, height: '0.55rem' }} />
          </div>
        ))}
        <p className="text-[0.6rem] tracking-[0.3em] uppercase text-slate mt-3">
          Preview — full document gated
        </p>
      </div>

      {/* Inline email capture */}
      {!emailEntered ? (
        <button
          onClick={() => setEmailEntered(true)}
          className="btn-primary w-full justify-center text-center"
          aria-label={`Download ${resource.title}`}
        >
          Download Free
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 1v7M2.5 6l3.5 3.5L9.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      ) : (
        <div className="space-y-3">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-console border border-[rgba(234,236,240,0.12)] text-signal text-sm px-4 py-3 placeholder:text-bulkhead focus:outline-none focus:border-imo-red transition-colors"
            autoFocus
            aria-label="Email address for download"
          />
          <button
            className="btn-primary w-full justify-center"
            onClick={() => alert('Thank you — the document will be sent to your inbox.')}
            aria-label="Submit email and download"
          >
            Send to Inbox
          </button>
        </div>
      )}
    </div>
  );
}

function PrimaryChecklist() {
  const [expanded, setExpanded] = useState(false);
  const [email, setEmail] = useState('');
  const [vesselType, setVesselType] = useState('');
  const [fleetSize, setFleetSize] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [expanded]);

  return (
    <div className="bg-navy-mid border border-[rgba(6,182,212,0.2)] p-8 md:p-12 relative overflow-hidden">
      {/* Red corner accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-vibrant-cyan" aria-hidden="true" />

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* Left — copy */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="red-rule" />
            <span className="text-[0.65rem] tracking-[0.4em] uppercase text-vibrant-cyan font-semibold">
              Primary Resource
            </span>
          </div>
          <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-pearl leading-tight mb-4">
            Strategic Compliance Framework
          </h2>
          <p className="text-slate text-base leading-relaxed font-light mb-6">
            The comprehensive framework our consultants use to transform regulatory complexity 
            into strategic advantage. Includes implementation templates, monitoring protocols, 
            and performance metrics used by leading maritime organizations.
          </p>
          <div className="flex flex-wrap gap-4 text-[0.65rem] tracking-[0.3em] uppercase text-slate font-semibold">
            <span>15 Frameworks</span>
            <span className="text-vibrant-cyan/40">·</span>
            <span>47 Templates</span>
            <span className="text-vibrant-cyan/40">·</span>
            <span>Updated March 2026</span>
          </div>
        </div>

        {/* Right — form */}
        <div>
          {!expanded ? (
            <button
              onClick={() => setExpanded(true)}
              className="btn-primary text-sm py-4 px-8 w-full sm:w-auto"
              aria-label="Open Strategic Compliance Framework download form"
            >
              Download the Strategic Framework
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M7 1v8M3 7l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          ) : (
            <div className="space-y-4">
              <input
                ref={inputRef}
                type="email"
                placeholder="Operations manager email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-deep-navy border border-[rgba(71,85,105,0.12)] text-pearl text-sm px-4 py-3 placeholder:text-slate focus:outline-none focus:border-vibrant-cyan transition-colors"
                aria-label="Email address"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={vesselType}
                  onChange={(e) => setVesselType(e.target.value)}
                  className="bg-deep-navy border border-[rgba(71,85,105,0.12)] text-sm px-4 py-3 focus:outline-none focus:border-vibrant-cyan transition-colors"
                  style={{ color: vesselType ? '#F8FAFC' : '#475569' }}
                  aria-label="Vessel type"
                >
                  <option value="" disabled>Vessel Type</option>
                  <option value="tanker">Tanker</option>
                  <option value="bulk">Bulk Carrier</option>
                  <option value="container">Container</option>
                  <option value="roro">RoRo / Ferry</option>
                  <option value="gas">Gas Carrier</option>
                  <option value="general">General Cargo</option>
                  <option value="other">Other</option>
                </select>
                <select
                  value={fleetSize}
                  onChange={(e) => setFleetSize(e.target.value)}
                  className="bg-deep-navy border border-[rgba(71,85,105,0.12)] text-sm px-4 py-3 focus:outline-none focus:border-vibrant-cyan transition-colors"
                  style={{ color: fleetSize ? '#F8FAFC' : '#475569' }}
                  aria-label="Fleet size"
                >
                  <option value="" disabled>Fleet Size</option>
                  <option value="1-5">1–5 vessels</option>
                  <option value="6-15">6–15 vessels</option>
                  <option value="16-30">16–30 vessels</option>
                  <option value="31-50">31–50 vessels</option>
                  <option value="50+">50+ vessels</option>
                </select>
              </div>
              <button
                className="btn-primary w-full justify-center py-4"
                onClick={() => alert('Your Strategic Framework is on its way.')}
                aria-label="Submit and download framework"
              >
                Send Framework to Inbox
              </button>
              <p className="text-[0.6rem] tracking-[0.2em] text-slate text-center uppercase">
                No spam. One email. Unsubscribe any time.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ResourcesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>('.resources-reveal');
    items.forEach((item) => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(28px)';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const revealItems = entry.target.querySelectorAll<HTMLElement>('.resources-reveal');
            revealItems.forEach((item, i) => {
              setTimeout(() => {
                item.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
              }, i * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="resources" className="py-24 md:py-32 bg-deep-navy border-t border-[rgba(71,85,105,0.12)]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="resources-reveal flex items-center gap-6 mb-6">
          <span className="red-rule" />
          <span className="text-[0.65rem] tracking-[0.45em] uppercase text-slate font-semibold">
            Intelligence Resources
          </span>
        </div>

        <div className="resources-reveal mb-16">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-pearl leading-tight tracking-tight max-w-3xl">
            Strategic insights before the commitment.
            <span className="text-slate font-light italic"> Every resource demonstrates value before requesting access.</span>
          </h2>
        </div>

        {/* Primary CTA */}
        <div className="resources-reveal mb-16">
          <PrimaryChecklist />
        </div>

        {/* Secondary resources */}
        <div className="resources-reveal mb-8 flex items-center gap-4">
          <span className="text-[0.65rem] tracking-[0.4em] uppercase text-slate font-semibold">Additional Intelligence</span>
          <div className="flex-1 h-px bg-[rgba(71,85,105,0.12)]" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {RESOURCES.map((resource, i) => (
            <div key={resource.id} className="resources-reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <ResourceCard resource={resource} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}