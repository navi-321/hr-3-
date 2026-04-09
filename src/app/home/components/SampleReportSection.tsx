'use client';
import React, { useEffect, useRef, useState } from 'react';

const roleData = [
  { role: 'Senior Engineer (IC4)', current: 128000, market: 151200, percentile: 38, gap: -23200 },
  { role: 'Engineering Manager', current: 158000, market: 176400, percentile: 44, gap: -18400 },
  { role: 'Product Manager II', current: 112000, market: 124800, percentile: 52, gap: -12800 },
  { role: 'Head of Data Science', current: 172000, market: 188000, percentile: 46, gap: -16000 },
];

export default function SampleReportSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="sample" ref={sectionRef} className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-primary/30 bg-primary/8 mb-5">
              <span className="text-xs font-mono-data text-teal-400 uppercase tracking-widest">Sample Report</span>
            </div>
            <h2 className="text-4xl md:text-[46px] font-bold tracking-tight leading-[1.1] text-surface">
              This is what your
              <br />
              <span className="text-gradient-teal">top candidates already know.</span>
            </h2>
          </div>
          <a
            href="#quiz"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow whitespace-nowrap"
          >
            Run My Audit →
          </a>
        </div>

        {/* Report preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main comp table */}
          <div className="lg:col-span-2 bg-bg-card rounded-xl border border-white/[0.07] overflow-hidden">
            {/* Table header */}
            <div className="px-6 py-4 border-b border-white/[0.05] flex items-center justify-between">
              <div>
                <div className="text-xs font-mono-data text-text-dim uppercase tracking-widest mb-1">Pay Band Gap Analysis</div>
                <div className="text-sm font-semibold text-surface">Software & Tech · Pacific Northwest · Q2 2026</div>
              </div>
              <div className="px-2.5 py-1 rounded-md bg-orange-500/12 border border-orange-500/22 text-xs font-mono-data text-orange-400 font-semibold">
                Below Market
              </div>
            </div>

            <div className="p-6 space-y-6">
              {roleData?.map((item, index) => (
                <div
                  key={item?.role}
                  className="space-y-2"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateX(0)' : 'translateX(-18px)',
                    transition: `all 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${index * 110}ms`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-surface">{item?.role}</span>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-data text-xs text-text-muted">
                        Current: <span className="text-surface">${item?.current?.toLocaleString()}</span>
                      </span>
                      <span className="font-mono-data text-xs text-text-muted">
                        P50: <span className="text-accent">${item?.market?.toLocaleString()}</span>
                      </span>
                      <span className="font-mono-data text-xs text-orange-400 font-semibold">
                        Gap: ${Math.abs(item?.gap)?.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="relative h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="absolute inset-y-0 left-0 rounded-full bg-white/10 w-full" />
                    <div
                      className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-1000"
                      style={{ width: visible ? `${(item?.current / item?.market) * 74}%` : '0%' }}
                    />
                    <div
                      className="absolute inset-y-0 rounded-full bg-accent transition-all duration-1000"
                      style={{
                        left: visible ? `${(item?.current / item?.market) * 74}%` : '0%',
                        width: visible ? `${100 - (item?.current / item?.market) * 74}%` : '0%',
                        opacity: 0.38,
                      }}
                    />
                    <div
                      className="absolute inset-y-0 w-0.5 bg-accent"
                      style={{ left: `${item?.percentile}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono-data text-text-dim">
                    <span>P10</span>
                    <span className="text-accent">P{item?.percentile} ← You are here</span>
                    <span>P90</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            {/* Overall score */}
            <div className="bg-bg-card rounded-xl border border-white/[0.07] p-6 text-center">
              <div className="text-xs font-mono-data text-text-dim uppercase tracking-widest mb-4">Overall Band Score</div>
              <div className="relative w-28 h-28 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke="#F59E0B" strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray="264"
                    strokeDashoffset={visible ? 264 - (264 * 38) / 100 : 264}
                    style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.5s' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono-data text-3xl font-bold text-surface">38</span>
                  <span className="text-[10px] text-text-dim">/ 100</span>
                </div>
              </div>
              <div className="text-sm font-semibold text-orange-400 mb-1">Lagging Market</div>
              <p className="text-xs text-text-muted leading-relaxed">
                62% of employers you compete with for talent score higher. You are likely losing finalists before the final round.
              </p>
            </div>

            {/* Market pressure */}
            <div className="bg-bg-card rounded-xl border border-white/[0.07] p-5">
              <div className="text-xs font-mono-data text-text-dim uppercase tracking-widest mb-4">Hiring Pressure by Market</div>
              {[
                { market: 'Austin, TX', pressure: 74, level: 'high' },
                { market: 'Seattle, WA', pressure: 91, level: 'high' },
                { market: 'Chicago, IL', pressure: 58, level: 'moderate' },
              ]?.map((m) => (
                <div key={m?.market} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-surface font-medium">{m?.market}</span>
                    <span className={`font-mono-data font-semibold ${m?.level === 'high' ? 'text-accent' : 'text-yellow-400'}`}>
                      {m?.pressure}%
                    </span>
                  </div>
                  <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${m?.level === 'high' ? 'bg-accent' : 'bg-yellow-400'}`}
                      style={{ width: visible ? `${m?.pressure}%` : '0%', transitionDelay: '0.8s' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Locked teaser */}
            <div className="bg-primary/7 rounded-xl border border-primary/18 p-5">
              <div className="text-xs font-mono-data text-teal-400 uppercase tracking-widest mb-3">🔒 Full Report Includes</div>
              <ul className="space-y-2 text-xs text-text-muted">
                {[
                  'Level-by-level percentile detail',
                  'Peer company pay intelligence',
                  '18-month trend projection',
                  'Recommended band adjustments',
                  'Retention risk indicator',
                ]?.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-primary-hover" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="#quiz"
                className="mt-4 block text-center py-2.5 rounded-lg text-sm font-semibold text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow"
              >
                Run My Audit →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}