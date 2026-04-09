import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.05] py-9 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
        <AppLogo
          text="PayIndex"
          iconName="ChartBarIcon"
          size={22}
          className="text-surface/50 font-medium"
        />
        <div className="flex items-center gap-7 text-sm font-medium text-text-muted">
          <a href="#" className="hover:text-surface transition-colors">Privacy</a>
          <a href="#" className="hover:text-surface transition-colors">Terms</a>
          <a href="#" className="hover:text-surface transition-colors">Methodology</a>
          <a href="#" className="hover:text-surface transition-colors">Contact</a>
        </div>
        <p className="text-sm text-text-dim font-mono-data">© 2026 PayIndex Inc.</p>
      </div>
    </footer>
  );
}