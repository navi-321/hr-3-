'use client';
import React, { useEffect, useRef, useState } from 'react';

interface CardData {
  type: 'industry' | 'role' | 'market' | 'testimonial';
  category?: string;
  title: string;
  subtitle?: string;
  range?: string;
  percentile?: number;
  change?: string;
  positive?: boolean;
  quote?: string;
  author?: string;
  company?: string;
  employees?: number;
  heatLevel?: 'low' | 'mid' | 'high';
}

const gridCards: CardData[] = [
  // Row 1: Industry categories
  {
    type: 'industry', category: 'TECHNOLOGY', title: 'Software & SaaS',
    subtitle: 'Senior Engineer', range: '$138,000 – $172,000',
    percentile: 62, change: '+9.1%', positive: true,
  },
  {
    type: 'industry', category: 'HEALTHCARE', title: 'Health Systems',
    subtitle: 'Nurse Manager', range: '$92,400 – $118,000',
    percentile: 51, change: '+7.6%', positive: true,
  },
  {
    type: 'industry', category: 'FINANCE', title: 'Financial Services',
    subtitle: 'Risk Analyst', range: '$84,000 – $110,500',
    percentile: 58, change: '+5.3%', positive: true,
  },
  {
    type: 'testimonial',
    title: 'Client Voice',
    quote: 'We were underpaying our top engineers by nearly 20% compared to the regional median. PayIndex surfaced that gap in minutes, not months.',
    author: 'Jordan Park', company: 'Meridian Software', employees: 380,
  },
  // Row 2: Role benchmarks
  {
    type: 'role', title: 'Senior Software Eng.',
    subtitle: 'IC Level 4 · National',
    range: '$148,200', percentile: 71,
    change: 'P44 → P71 over 12 months', positive: true,
  },
  {
    type: 'role', title: 'Product Manager',
    subtitle: 'B2B SaaS · Midwest',
    range: '$112,500', percentile: 48,
    change: 'At market median', positive: false,
  },
  {
    type: 'role', title: 'VP of Engineering',
    subtitle: 'Series B startups · National',
    range: '$218,000 – $270,000', percentile: 68,
    change: '+12.4% YoY', positive: true,
  },
  {
    type: 'role', title: 'Head of People',
    subtitle: 'Multi-vertical · Remote-first',
    range: '$155,000 – $195,000', percentile: 53,
    change: 'Wide variance market', positive: false,
  },
  // Row 3: Market heat
  {
    type: 'market', title: 'Austin, TX',
    subtitle: 'Tech density: High', range: '$122,800 avg IC4',
    heatLevel: 'high', change: 'Above national P60',
  },
  {
    type: 'market', title: 'Chicago, IL',
    subtitle: 'Multi-sector', range: '$108,400 avg IC4',
    heatLevel: 'mid', change: '+6.9% hiring pressure',
  },
  {
    type: 'testimonial',
    title: 'Client Voice',
    quote: 'Our offer acceptance improved from 58% to 81% within two quarters. We are no longer writing offers blind.',
    author: 'Simone Ferrara', company: 'Crestline Health Group', employees: 1200,
  },
  {
    type: 'market', title: 'Seattle, WA',
    subtitle: 'Engineering surge', range: '$158,200 avg IC4',
    heatLevel: 'high', change: 'Fastest comp growth',
  },
];

function IndustryCard({ card, illuminated }: { card: CardData; illuminated: boolean }) {
  return (
    <div className={`network-card bg-bg-card rounded-xl p-5 cursor-pointer h-full ${illuminated ? 'illuminated' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <span className="px-2.5 py-1 rounded-md text-[10px] font-mono-data font-bold uppercase tracking-widest bg-primary/15 text-teal-400 border border-primary/25">
          {card.category}
        </span>
        <span className={`text-xs font-mono-data font-semibold ${card.positive ? 'text-accent' : 'text-orange-400'}`}>
          {card.change}
        </span>
      </div>
      <h3 className="text-base font-bold text-surface mb-1">{card.title}</h3>
      <p className="text-xs text-text-muted mb-4">{card.subtitle}</p>
      <div className="font-mono-data text-xl font-bold text-surface mb-3">{card.range}</div>
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] text-text-dim font-mono-data">
          <span>P25</span>
          <span className="text-accent font-semibold">P{card.percentile}</span>
          <span>P90</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full percentile-bar transition-all duration-700"
            style={{ width: `${card.percentile}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function RoleCard({ card, illuminated }: { card: CardData; illuminated: boolean }) {
  return (
    <div className={`network-card bg-bg-card rounded-xl p-5 cursor-pointer h-full ${illuminated ? 'illuminated' : ''}`}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0FB898" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div className="text-xs text-text-dim font-mono-data uppercase tracking-widest">Role</div>
      </div>
      <h3 className="text-base font-bold text-surface mb-1">{card.title}</h3>
      <p className="text-xs text-text-muted mb-4">{card.subtitle}</p>
      <div className="font-mono-data text-2xl font-bold text-surface mb-1">{card.range}</div>
      <div className={`text-xs font-mono-data ${card.positive ? 'text-accent' : 'text-text-muted'}`}>
        {card.change}
      </div>
      <div className="mt-4 pt-4 border-t border-white/[0.05]">
        <div className="flex items-center gap-2">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-primary via-primary-hover to-accent"
            style={{ width: `${card.percentile}%`, maxWidth: '100%' }}
          />
          <span className="text-[10px] font-mono-data text-accent font-bold">P{card.percentile}</span>
        </div>
      </div>
    </div>
  );
}

function MarketCard({ card, illuminated }: { card: CardData; illuminated: boolean }) {
  const heatColors = {
    low: 'bg-sky-500/20 border-sky-500/30 text-sky-400',
    mid: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
    high: 'bg-accent/20 border-accent/30 text-accent',
  };
  const dotColors = {
    low: 'bg-sky-400',
    mid: 'bg-yellow-400',
    high: 'bg-accent',
  };
  const level = card.heatLevel || 'mid';

  return (
    <div className={`network-card bg-bg-card rounded-xl p-5 cursor-pointer h-full ${illuminated ? 'illuminated' : ''}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full heat-dot ${dotColors[level]}`} />
          <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono-data font-bold uppercase tracking-widest border ${heatColors[level]}`}>
            {level === 'high' ? 'Competitive' : level === 'mid' ? 'Moderate' : 'Stable'}
          </span>
        </div>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="rgba(240,250,248,0.25)" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      </div>
      <h3 className="text-lg font-bold text-surface mb-1">{card.title}</h3>
      <p className="text-xs text-text-muted mb-3">{card.subtitle}</p>
      <div className="font-mono-data text-xl font-bold text-surface mb-1">{card.range}</div>
      <div className="text-xs text-text-muted font-mono-data">{card.change}</div>
    </div>
  );
}

function TestimonialCard({ card }: { card: CardData }) {
  return (
    <div className="network-card bg-gradient-to-br from-primary/18 to-primary-hover/8 rounded-xl p-5 cursor-pointer h-full border border-primary/20">
      <div className="flex items-center gap-2 mb-4">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="#0FB898">
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
          <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
        </svg>
        <span className="text-[10px] font-mono-data uppercase tracking-widest text-teal-400">Client Voice</span>
      </div>
      <p className="text-sm text-surface/90 leading-relaxed mb-4 italic">&ldquo;{card.quote}&rdquo;</p>
      <div className="border-t border-white/[0.07] pt-3">
        <div className="font-semibold text-sm text-surface">{card.author}</div>
        <div className="text-xs text-text-muted">{card.company}</div>
        <div className="font-mono-data text-xs text-accent mt-1">{card.employees} employees</div>
      </div>
    </div>
  );
}

export default function NetworkGrid() {
  const [illuminated, setIlluminated] = useState<Set<number>>(new Set());
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setTimeout(() => {
              setVisible((prev) => new Set([...prev, index]));
              setTimeout(() => {
                setIlluminated((prev) => new Set([...prev, index]));
                setTimeout(() => {
                  setIlluminated((prev) => {
                    const next = new Set(prev);
                    next.delete(index);
                    return next;
                  });
                }, 1100);
              }, 200);
            }, index * 75);
          }
        });
      },
      { threshold: 0.15 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="network" className="py-28 px-6 relative" ref={sectionRef}>
      {/* Section header */}
      <div className="max-w-7xl mx-auto mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-7">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-accent/25 bg-accent/5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent dot-live" />
              <span className="text-xs font-mono-data text-accent uppercase tracking-widest">Live Coverage Map</span>
            </div>
            <h2 className="text-4xl md:text-[46px] font-bold tracking-tight leading-[1.1] text-surface">
              Every card is a verified data point.
              <br />
              <span className="text-gradient-soft">Every row reveals a clearer picture.</span>
            </h2>
          </div>
          <p className="text-text-muted max-w-xs text-base leading-relaxed">
            Industry benchmarks. Role-level data. Metro hiring pressure. Paired with direct client outcomes from teams who already closed their pay gaps.
          </p>
        </div>
      </div>

      {/* Connection lines SVG overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 1400 800" preserveAspectRatio="xMidYMid slice">
          {visible.size > 4 && (
            <>
              <line
                x1="200" y1="200" x2="500" y2="200"
                stroke="rgba(15, 184, 152, 0.38)" strokeWidth="1"
                strokeDasharray="4 4"
                className={visible.size > 4 ? 'connection-line animated' : 'connection-line'}
              />
              <line
                x1="500" y1="200" x2="800" y2="350"
                stroke="rgba(245, 158, 11, 0.28)" strokeWidth="1"
                strokeDasharray="4 4"
                className={visible.size > 6 ? 'connection-line animated' : 'connection-line'}
              />
              <line
                x1="800" y1="350" x2="1100" y2="200"
                stroke="rgba(15, 184, 152, 0.32)" strokeWidth="1"
                strokeDasharray="4 4"
                className={visible.size > 8 ? 'connection-line animated' : 'connection-line'}
              />
            </>
          )}
        </svg>
      </div>

      {/* Card grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {gridCards.map((card, index) => (
          <div
            key={index}
            ref={(el) => { cardRefs.current[index] = el; }}
            data-index={index}
            className={`card-reveal ${visible.has(index) ? 'visible' : ''} ${
              card.type === 'testimonial' ? 'col-span-2 md:col-span-1' : ''
            }`}
            style={{ animationDelay: `${index * 55}ms` }}
          >
            {card.type === 'industry' && (
              <IndustryCard card={card} illuminated={illuminated.has(index)} />
            )}
            {card.type === 'role' && (
              <RoleCard card={card} illuminated={illuminated.has(index)} />
            )}
            {card.type === 'market' && (
              <MarketCard card={card} illuminated={illuminated.has(index)} />
            )}
            {card.type === 'testimonial' && (
              <TestimonialCard card={card} />
            )}
          </div>
        ))}
      </div>

      {/* Bottom summary */}
      <div className="max-w-7xl mx-auto mt-14 text-center">
        <p className="text-text-muted text-sm">
          <span className="font-mono-data text-accent font-semibold">28 industries</span> in the dataset.{' '}
          <span className="font-mono-data text-accent font-semibold">210+ metro markets</span> covered.{' '}
          Your next hire&apos;s market rate is already inside.
        </p>
      </div>
    </section>
  );
}