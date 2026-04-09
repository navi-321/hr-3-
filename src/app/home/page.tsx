import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import NetworkGrid from './components/NetworkGrid';
import QuizSection from './components/QuizSection';
import SampleReportSection from './components/SampleReportSection';
import StickyCtaBar from './components/StickyCtaBar';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg-deep">
      <Header />
      <HeroSection />
      <NetworkGrid />
      <QuizSection />
      <SampleReportSection />
      <Footer />
      <StickyCtaBar />
    </main>
  );
}