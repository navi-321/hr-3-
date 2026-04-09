'use client';
import React, { useState, useEffect } from 'react';

interface AssessmentStep {
  id: number;
  question: string;
  hint: string;
  type: 'single' | 'text' | 'range' | 'email';
  options?: string[];
  microInsight?: string;
}

const assessmentSteps: AssessmentStep[] = [
  {
    id: 1,
    question: 'How many full-time employees does your company have?',
    hint: 'We calibrate benchmarks to your headcount and organizational layer.',
    type: 'single',
    options: ['Fewer than 50', '50–199', '200–499', '500–1,999', '2,000+'],
    microInsight: 'Companies at your scale typically see the widest pay variance by location — often 18–31% within the same region for identical roles.',
  },
  {
    id: 2,
    question: 'Which industry best describes your organization?',
    hint: 'Compensation norms shift significantly by sector.',
    type: 'single',
    options: ['Software & Technology', 'Healthcare & Life Sciences', 'Financial Services', 'Manufacturing & Logistics', 'Professional Services', 'Other'],
    microInsight: 'Tech compensation has increased 11.4% YoY on average. Healthcare and finance are closing the gap rapidly in competitive metros.',
  },
  {
    id: 3,
    question: 'Which roles are you currently benchmarking or hiring for?',
    hint: 'Select the closest match.',
    type: 'single',
    options: ['Individual Contributor (IC)', 'Team Lead / Manager', 'Senior Manager / Director', 'VP / Head of Function', 'C-Suite / Executive', 'Mixed levels'],
    microInsight: 'Director-level roles have the highest offer-rejection rate (41%) when comp falls below local P55. Senior ICs are a close second at 36%.',
  },
  {
    id: 4,
    question: 'What is your current base salary range for the role you are most concerned about?',
    hint: 'Enter the range you are actively using — we will show you where it sits.',
    type: 'range',
    microInsight: '',
  },
  {
    id: 5,
    question: 'Which metro markets are your employees or candidates located in?',
    hint: 'Enter city names or postal codes, comma-separated.',
    type: 'text',
    microInsight: 'Metro matters more than state — within a single state, comp variance can exceed 26% for the same role and level.',
  },
  {
    id: 6,
    question: 'How does your team currently set compensation bands?',
    hint: 'Be honest — we have seen every approach.',
    type: 'single',
    options: ['Ad-hoc job board scraping', 'What we have always paid', 'HR consultant guidance', 'Peer benchmarking', 'A combination of methods', 'We use a formal comp framework'],
    microInsight: '68% of companies without a formal comp process lose offers to competitors within the same hiring week. Data-driven teams close 29% faster.',
  },
  {
    id: 7,
    question: 'Where should we deliver your Pay Band Audit Report?',
    hint: 'Includes your role\'s full percentile breakdown and market-specific band recommendations.',
    type: 'email',
    microInsight: '',
  },
];

export default function QuizSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showInsight, setShowInsight] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [rangeMin, setRangeMin] = useState('');
  const [rangeMax, setRangeMax] = useState('');
  const [textInput, setTextInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [score] = useState(38);

  const step = assessmentSteps[currentStep];
  const progress = ((currentStep + 1) / assessmentSteps.length) * 100;

  const handleSelect = (option: string) => {
    setAnswers((prev) => ({ ...prev, [step.id]: option }));
    if (step.microInsight) {
      setShowInsight(true);
    } else {
      setTimeout(() => advance(), 280);
    }
  };

  const advance = () => {
    setShowInsight(false);
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleContinue = () => advance();

  const handleSubmit = () => {
    if (emailInput) setCompleted(true);
  };

  useEffect(() => {
    setShowInsight(false);
    setTextInput('');
  }, [currentStep]);

  if (completed) {
    return (
      <section id="quiz" className="py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-bg-card rounded-2xl border border-white/[0.07] overflow-hidden">
            {/* Score header */}
            <div className="bg-gradient-to-br from-primary/25 to-primary-hover/15 p-8 text-center border-b border-white/[0.05]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent/10 border border-accent/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent dot-live" />
                <span className="text-xs font-mono-data text-accent uppercase tracking-widest">Pay Band Audit Ready</span>
              </div>
              <div className="relative w-40 h-40 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle
                    cx="50" cy="50" r="45" fill="none"
                    stroke="#F59E0B" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="283"
                    strokeDashoffset={283 - (283 * score) / 100}
                    style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono-data text-4xl font-bold text-surface">{score}</span>
                  <span className="text-xs text-text-muted">/ 100</span>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-surface mb-2">You are at the 38th percentile</h2>
              <p className="text-text-muted text-sm max-w-sm mx-auto">
                Your IC pay bands sit below market in 2 of your top 3 target metros. Offers in those markets are likely being undercut by better-positioned competitors.
              </p>
            </div>

            {/* Teaser breakdown */}
            <div className="p-8">
              <h3 className="text-sm font-semibold text-surface mb-4 uppercase tracking-widest">Preview: What your full report contains</h3>
              <div className="space-y-3 mb-6">
                {[
                  { label: 'Senior IC Base Pay vs. Market', status: 'Below P38', color: 'text-orange-400' },
                  { label: 'Director Band Competitive Gap', status: 'Below P41', color: 'text-orange-400' },
                  { label: 'Equity Benchmark Comparison', status: '🔒 Locked', color: 'text-text-dim' },
                  { label: 'Market Hiring Pressure Score', status: '🔒 Locked', color: 'text-text-dim' },
                  { label: 'Peer Company Comp Intelligence', status: '🔒 Locked', color: 'text-text-dim' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-2.5 border-b border-white/[0.04]">
                    <span className="text-sm text-text-muted">{item.label}</span>
                    <span className={`text-sm font-mono-data font-semibold ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>

              <div className="bg-primary/8 border border-primary/20 rounded-xl p-5 mb-5">
                <p className="text-sm text-surface/90 leading-relaxed">
                  <span className="text-accent font-semibold">Unlock your full report</span> — enter your name, work email, and company to receive a complete Pay Band Audit with role-level percentiles and metro-specific recommendations.
                </p>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim focus:outline-none focus:border-primary-hover/50 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Work email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim focus:outline-none focus:border-primary-hover/50 transition-colors"
                />
                <input
                  type="text"
                  placeholder="Company name"
                  value={companyInput}
                  onChange={(e) => setCompanyInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim focus:outline-none focus:border-primary-hover/50 transition-colors"
                />
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-xl font-bold text-base text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow"
                >
                  Unlock My Pay Band Audit →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-28 px-6 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[380px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(14, 127, 110, 0.16) 0%, transparent 70%)',
            filter: 'blur(90px)',
          }}
        />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Section label */}
        <div className="text-center mb-11">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-primary/30 bg-primary/8 mb-5">
            <span className="text-xs font-mono-data text-teal-400 uppercase tracking-widest">Pay Band Audit</span>
          </div>
          <h2 className="text-4xl font-bold text-surface mb-3 tracking-tight">Audit Your Compensation Bands</h2>
          <p className="text-text-muted">7 questions. Personalized market score. Under 2 minutes.</p>
        </div>

        {/* Assessment card */}
        <div className="bg-bg-card rounded-2xl border border-white/[0.07] overflow-hidden">
          {/* Progress bar */}
          <div className="px-6 pt-6 pb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono-data text-text-dim">
                Question {currentStep + 1} of {assessmentSteps.length}
              </span>
              <span className="text-xs font-mono-data text-accent font-semibold">
                {Math.round(progress)}% complete
              </span>
            </div>
            <div className="h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="px-6 pb-7">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-surface mb-2 leading-snug">{step.question}</h3>
              <p className="text-sm text-text-muted">{step.hint}</p>
            </div>

            {/* Micro insight */}
            {showInsight && step.microInsight && (
              <div
                className="mb-5 p-4 rounded-xl bg-accent/6 border border-accent/18"
                style={{ animation: 'floatUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
              >
                <div className="flex items-start gap-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <p className="text-sm text-surface/90 leading-relaxed">{step.microInsight}</p>
                </div>
                <button
                  onClick={handleContinue}
                  className="mt-3 w-full py-2.5 rounded-xl text-sm font-semibold text-bg-deep bg-accent hover:bg-accent/90 transition-all"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Single select options */}
            {step.type === 'single' && !showInsight && (
              <div className="space-y-2">
                {step.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleSelect(option)}
                    className={`quiz-option w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium text-surface transition-all
                      ${answers[step.id] === option
                        ? 'border-accent bg-accent/7 text-accent'
                        : 'border-white/[0.09] bg-white/[0.02] hover:border-primary-hover/45 hover:bg-primary/5'
                      }`}
                  >
                    <span className="font-mono-data text-text-dim mr-3 text-xs">
                      {String.fromCharCode(65 + (step.options?.indexOf(option) || 0))}
                    </span>
                    {option}
                  </button>
                ))}
              </div>
            )}

            {/* Range input */}
            {step.type === 'range' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-text-dim font-mono-data uppercase tracking-widest mb-2 block">Floor ($)</label>
                    <input
                      type="number"
                      placeholder="e.g. 95000"
                      value={rangeMin}
                      onChange={(e) => setRangeMin(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim font-mono-data focus:outline-none focus:border-primary-hover/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-dim font-mono-data uppercase tracking-widest mb-2 block">Ceiling ($)</label>
                    <input
                      type="number"
                      placeholder="e.g. 130000"
                      value={rangeMax}
                      onChange={(e) => setRangeMax(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim font-mono-data focus:outline-none focus:border-primary-hover/50 transition-colors"
                    />
                  </div>
                </div>
                {rangeMin && rangeMax && (
                  <div className="p-3 rounded-xl bg-primary/8 border border-primary/18">
                    <p className="text-xs text-text-muted">
                      Band entered:{' '}
                      <span className="font-mono-data text-surface font-semibold">
                        ${parseInt(rangeMin).toLocaleString()} – ${parseInt(rangeMax).toLocaleString()}
                      </span>
                    </p>
                  </div>
                )}
                <button
                  onClick={() => { setAnswers((p) => ({ ...p, [step.id]: `${rangeMin}-${rangeMax}` })); advance(); }}
                  disabled={!rangeMin || !rangeMax}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm text-bg-deep bg-accent hover:bg-accent/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Text input */}
            {step.type === 'text' && (
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="e.g. Austin TX, Chicago IL, Seattle WA"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim font-mono-data focus:outline-none focus:border-primary-hover/50 transition-colors"
                />
                <button
                  onClick={() => { setAnswers((p) => ({ ...p, [step.id]: textInput })); advance(); }}
                  disabled={!textInput}
                  className="w-full py-3.5 rounded-xl font-semibold text-sm text-bg-deep bg-accent hover:bg-accent/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Email step */}
            {step.type === 'email' && (
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-surface placeholder-text-dim focus:outline-none focus:border-primary-hover/50 transition-colors"
                />
                <button
                  onClick={() => { setAnswers((p) => ({ ...p, [step.id]: emailInput })); setCompleted(true); }}
                  disabled={!emailInput}
                  className="w-full py-4 rounded-xl font-bold text-base text-bg-deep bg-accent hover:bg-accent/90 transition-all amber-glow disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Get My Pay Band Audit →
                </button>
                <p className="text-xs text-text-dim text-center">One report delivered. No recurring emails. Unsubscribe anytime.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sample report link */}
        <div className="text-center mt-5">
          <a href="#sample" className="text-sm text-text-muted hover:text-surface transition-colors underline underline-offset-4">
            Preview a sample report first
          </a>
        </div>
      </div>
    </section>
  );
}