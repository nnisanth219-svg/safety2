'use client';

import React, { useEffect, useRef } from 'react';

interface ProcessStep {
  number: string;
  phase: string;
  title: string;
  description: string;
  deliverable: string;
  deliverableType: 'checklist' | 'matrix' | 'timeline' | 'report';
  items: { label: string; checked: boolean; redacted?: boolean }[];
}

const STEPS: ProcessStep[] = [
  {
    number: '01',
    phase: 'Phase One',
    title: 'Regulatory Intelligence Gathering',
    description:
      'We continuously monitor and analyze regulatory changes across 24 maritime authorities, identifying emerging compliance patterns before they become enforcement priorities. Our intelligence network tracks draft legislation, circular amendments, and inspection trend data from major port states.',
    deliverable: 'Intelligence Brief',
    deliverableType: 'checklist',
    items: [
      { label: 'IMO Circular Analysis — Q4 2025', checked: true },
      { label: 'Paris MOU Inspection Trends', checked: true },
      { label: 'USCG Policy Updates — Restricted', checked: false, redacted: true },
      { label: 'Tokyo MOU Annual Report 2025', checked: false },
      { label: 'Flag State Enforcement Patterns', checked: true },
      { label: 'Emerging Risk Indicators — Q1 2026', checked: false, redacted: true },
    ],
  },
  {
    number: '02',
    phase: 'Phase Two',
    title: 'Fleet Compliance Assessment',
    description:
      'Our proprietary assessment engine evaluates your entire fleet against current and upcoming regulatory requirements. We generate a comprehensive compliance scorecard highlighting vulnerabilities, optimization opportunities, and strategic priorities for the next 12-18 months.',
    deliverable: 'Compliance Scorecard',
    deliverableType: 'matrix',
    items: [
      { label: 'Vessel-Specific Risk Profiles', checked: true },
      { label: 'Regulatory Gap Analysis', checked: true },
      { label: 'Cost-Benefit Optimization — Client Data', checked: false, redacted: true },
      { label: 'Crew Training Requirements Matrix', checked: true },
      { label: 'Equipment Upgrade Roadmap', checked: false },
      { label: 'Insurance Premium Impact Analysis', checked: false, redacted: true },
    ],
  },
  {
    number: '03',
    phase: 'Phase Three',
    title: 'Strategic Implementation Planning',
    description:
      'We translate compliance requirements into actionable implementation plans with clear timelines, resource allocation, and success metrics. Our project management framework ensures seamless coordination between vessel operations, technical departments, and shore-side management teams.',
    deliverable: 'Implementation Roadmap',
    deliverableType: 'timeline',
    items: [
      { label: 'Q1 2026 — Critical System Upgrades', checked: true },
      { label: 'Q2 2026 — Crew Training Programs', checked: true },
      { label: 'Q3 2026 — Documentation Overhaul', checked: true },
      { label: 'Q4 2026 — Technology Integration', checked: false, redacted: true },
      { label: 'Q1 2027 — Certification Updates', checked: false },
      { label: 'Q2 2027 — Full Compliance Validation', checked: false, redacted: true },
    ],
  },
  {
    number: '04',
    phase: 'Phase Four',
    title: 'Continuous Optimization & Monitoring',
    description:
      'Our platform provides real-time monitoring of your fleet\'s compliance status, automated alerts for regulatory changes, and predictive analytics to anticipate future requirements. We continuously refine your compliance strategy based on performance data and emerging industry trends.',
    deliverable: 'Optimization Dashboard',
    deliverableType: 'report',
    items: [
      { label: 'Real-Time Compliance Monitoring', checked: true },
      { label: 'Predictive Risk Analytics', checked: true },
      { label: 'Automated Regulatory Alerts', checked: true },
      { label: 'Performance Benchmarking — Premium', checked: false, redacted: true },
      { label: 'Cost Optimization Insights', checked: false, redacted: true },
      { label: 'Strategic Advisory Reports', checked: false },
    ],
  },
];

function DeliverableCard({ step }: { step: ProcessStep }) {
  return (
    <div className="deliverable-card rounded-sm p-6 md:p-8 h-full">
      {/* Card header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[rgba(71,85,105,0.12)]">
        <div>
          <p className="text-[0.6rem] tracking-[0.35em] uppercase text-slate font-semibold mb-1">Deliverable</p>
          <p className="text-pearl text-sm font-semibold tracking-wide">{step.deliverable}</p>
        </div>
        <div className="w-8 h-8 border border-[rgba(71,85,105,0.15)] flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1" className="text-slate"/>
            <path d="M4 5h6M4 7h4M4 9h5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="text-slate"/>
          </svg>
        </div>
      </div>

      {/* Checklist rows */}
      <div className="space-y-0">
        {step.items.map((item, i) => (
          <div key={i} className="checklist-row" style={{ opacity: item.checked ? 1 : 0.5 }}>
            <div className={`checklist-dot ${item.checked ? 'red' : ''}`} />
            {item.redacted ? (
              <span className="flex items-center gap-1.5 flex-1">
                <span className="redacted" style={{ width: `${45 + (i * 8)}%` }} />
                <span className="redacted" style={{ width: `${20 + (i * 5)}%` }} />
              </span>
            ) : (
              <span className="flex-1 truncate">{item.label}</span>
            )}
            {item.checked && (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="flex-shrink-0">
                <path d="M2 5l2.5 2.5L8 2.5" stroke="#06B6D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Redacted footer note */}
      <div className="mt-6 pt-4 border-t border-[rgba(234,236,240,0.06)] flex items-center gap-2">
        <span className="text-[0.6rem] tracking-[0.3em] uppercase text-slate">Full document available to clients</span>
      </div>
    </div>
  );
}

function ProcessStep({ step, index }: { step: ProcessStep; index: number }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 !== 0;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const children = el.querySelectorAll<HTMLElement>('.process-reveal');
    children.forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(30px)';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll<HTMLElement>('.process-reveal');
            items.forEach((item, i) => {
              setTimeout(() => {
                item.style.transition = 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
              }, i * 120);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`py-24 md:py-32 ${index % 2 === 0 ? 'bg-deep-navy' : 'bg-navy-light'}`}
      id={index === 0 ? 'process' : undefined}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className={`grid lg:grid-cols-2 gap-16 lg:gap-24 items-center ${isReversed ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Text side */}
          <div className={`relative ${isReversed ? 'lg:col-start-2' : ''}`}>
            {/* Giant background number */}
            <span
              className="process-number select-none pointer-events-none"
              aria-hidden="true"
              style={{ left: isReversed ? 'auto' : '-1rem', right: isReversed ? '-1rem' : 'auto' }}
            >
              {step.number}
            </span>

            <div className="relative z-10">
              <div className="process-reveal flex items-center gap-3 mb-6">
                <span className="red-rule" />
                <span className="text-[0.65rem] tracking-[0.4em] uppercase text-vibrant-cyan font-semibold">
                  {step.phase}
                </span>
              </div>

              <h2 className="process-reveal font-display text-[clamp(2rem,4vw,3.25rem)] font-bold text-pearl leading-tight tracking-tight mb-6">
                {step.title}
              </h2>

              <p className="process-reveal text-slate text-base leading-relaxed font-light max-w-lg">
                {step.description}
              </p>

              <div className="process-reveal mt-10 flex items-center gap-4">
                <div className="w-10 h-px bg-vibrant-cyan" />
                <span className="text-[0.65rem] tracking-[0.35em] uppercase text-pearl-dim font-semibold">
                  Deliverable: {step.deliverable}
                </span>
              </div>
            </div>
          </div>

          {/* Deliverable card side */}
          <div className={`process-reveal ${isReversed ? 'lg:col-start-1' : ''}`}>
            <DeliverableCard step={step} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProcessSection() {
  return (
    <section>
      {/* Section label */}
      <div className="bg-deep-navy py-12 border-t border-[rgba(71,85,105,0.12)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center gap-6">
          <span className="red-rule" />
          <span className="text-[0.65rem] tracking-[0.45em] uppercase text-slate font-semibold">
            The Vision Methodology
          </span>
        </div>
      </div>
      {STEPS.map((step, i) => (
        <ProcessStep key={step.number} step={step} index={i} />
      ))}
    </section>
  );
}