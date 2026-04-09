import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] bg-bg-deep/85 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 h-[60px] flex items-center justify-between">
        <AppLogo
          text="PayIndex"
          iconName="ChartBarIcon"
          size={26}
          className="text-surface font-bold tracking-tight"
        />
        <nav className="hidden md:flex items-center gap-9">
          <a
            href="#network"
            className="text-sm font-medium text-text-muted hover:text-surface transition-colors"
          >
            Data Coverage
          </a>
          <a
            href="#how-it-works"
            className="text-sm font-medium text-text-muted hover:text-surface transition-colors"
          >
            How It Works
          </a>
          <a
            href="#sample"
            className="text-sm font-medium text-text-muted hover:text-surface transition-colors"
          >
            Sample Report
          </a>
        </nav>
        <a
          href="#quiz"
          className="px-5 py-2 rounded-lg text-sm font-semibold text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow"
        >
          Audit My Pay Bands
        </a>
      </div>
    </header>
  );
}