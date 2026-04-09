'use client';
import React, { useEffect, useState } from 'react';

export default function StickyCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight * 1.8;
      setVisible(scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-500 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="border-t border-white/[0.06] bg-bg-deep/96 backdrop-blur-2xl px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden md:block">
            <div className="text-sm font-semibold text-surface">Stop writing offers from memory.</div>
            <div className="text-xs text-text-muted">11,340 employer records refreshed this month.</div>
          </div>
          <div className="flex items-center gap-4 ml-auto">
            <a
              href="#sample"
              className="text-sm font-medium text-text-muted hover:text-surface transition-colors underline underline-offset-4"
            >
              View sample
            </a>
            <a
              href="#quiz"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
              Audit My Pay Bands
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}