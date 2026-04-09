'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const statRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (statRef?.current) {
        statRef.current.style.opacity = '1';
        statRef.current.style.transform = 'translateY(0)';
      }
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen pt-[60px] overflow-hidden noise-overlay">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      {/* Radial glow — teal */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[760px] h-[480px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(14, 127, 110, 0.28) 0%, transparent 70%)',
            filter: 'blur(70px)',
          }}
        />
      </div>
      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-px pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(245, 158, 11, 0.35), transparent)',
          animation: 'scanLine 7s linear infinite',
          top: 0,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-0">
        {/* Live badge */}
        <div
          ref={statRef}
          className="mb-7"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.75s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg border border-primary-hover/25 bg-primary/8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent dot-live" />
            <span className="font-mono-data text-sm font-semibold text-teal-400">
              11,340 employer records updated this month
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="max-w-4xl mb-7">
          <h1 className="hero-headline text-5xl md:text-[68px] font-bold tracking-tight leading-[1.02] mb-5">
            <span className="text-surface">Pay with confidence,</span>
            <br />
            <span className="text-gradient-teal">not approximation.</span>
          </h1>
          <p className="text-[1.1rem] text-text-muted max-w-2xl leading-relaxed">
            Live compensation data from entry-level coordinators to senior directors —
            aggregated across thousands of verified employer records so every offer
            you write is anchored in reality.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-11">
          <a
            href="#quiz"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-bold text-sm text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
            Audit My Pay Bands
          </a>
          <a
            href="#sample"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-surface transition-colors underline underline-offset-4"
          >
            Preview a Sample Report
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Hero image */}
        <div className="relative rounded-xl overflow-hidden border border-white/[0.07] shadow-2xl scan-overlay">
          <AppImage
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1400&q=80"
            alt="HR team reviewing pay band data on dual monitors in a modern open office"
            className="w-full h-[420px] md:h-[510px] object-cover object-center"
            priority
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep via-bg-deep/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-transparent" />

          {/* Floating data card — right */}
          <div className="absolute top-6 right-6 hidden md:block">
            <div className="bg-bg-card/92 backdrop-blur-xl border border-white/10 rounded-xl p-4 w-52">
              <div className="text-xs text-text-dim font-mono-data uppercase tracking-widest mb-1">Tech · L4 Eng Base</div>
              <div className="text-2xl font-bold font-mono-data text-surface">$142,600</div>
              <div className="text-xs text-accent font-mono-data mt-1">↑ 9% vs prior year</div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent w-[71%]" />
              </div>
              <div className="flex justify-between text-[10px] text-text-dim font-mono-data mt-1">
                <span>P25</span><span className="text-accent font-semibold">P71</span><span>P90</span>
              </div>
            </div>
          </div>

          {/* Floating data card — left */}
          <div className="absolute bottom-6 left-6 hidden md:block">
            <div className="bg-bg-card/92 backdrop-blur-xl border border-accent/20 rounded-xl p-4 w-60">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-accent dot-live" />
                <span className="text-xs text-text-dim font-mono-data uppercase tracking-widest">Live data pull</span>
              </div>
              <div className="text-sm text-surface font-medium">Healthcare · Austin, TX</div>
              <div className="text-xs text-text-muted mt-1">Director of Nursing rate refreshed</div>
              <div className="font-mono-data text-accent text-lg font-bold mt-2">$108,000 — $131,500</div>
            </div>
          </div>

          {/* Bottom stat bar */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.05] bg-bg-deep/80 backdrop-blur-sm px-6 py-3 flex items-center gap-8">
            {[
              { label: 'Industries Tracked', value: '28' },
              { label: 'Metro Markets', value: '210+' },
              { label: 'Job Functions', value: '94' },
              { label: 'Records Updated/Mo', value: '1.8M' },
            ]?.map((stat) => (
              <div key={stat?.label} className="hidden sm:block">
                <div className="font-mono-data text-lg font-bold text-surface">{stat?.value}</div>
                <div className="text-[11px] text-text-dim uppercase tracking-widest">{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}