import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { HERO_CONTENT } from '../data/content';
import { AssessmentForm } from './AssessmentForm';

interface HeroSectionProps {
  onFormSuccess?: (summary?: { fullName: string; consultationMode: string; oaGrade: string }) => void;
}

export function HeroSection({ onFormSuccess }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#092822] via-[#0E3B33] to-[#0B2D48] text-white"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#19ABA7]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#C89A3E]/10 blur-3xl"
      />

      <div className="relative mx-auto w-full px-4 py-8 sm:px-6 lg:px-10 lg:py-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: High-Impact Value Proposition */}
          <div className="flex flex-col justify-between text-center lg:col-span-7 lg:text-left">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C67E]/40 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E5C67E] backdrop-blur-sm sm:text-xs">
                <span>{HERO_CONTENT.eyebrow}</span>
              </div>

              <h1 className="font-display mt-5 text-3xl font-bold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {HERO_CONTENT.headline}
              </h1>

              <p className="mt-4 text-lg font-semibold text-[#E5C67E] sm:text-xl">
                {HERO_CONTENT.subheadline}
              </p>

              <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-100/90 sm:text-base">
                {HERO_CONTENT.leadQuestions.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="pt-1 font-medium text-white">{HERO_CONTENT.introLine}</p>
              </div>
            </div>

            {/* 5 Assessment Pillars */}
            <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
              <p className="text-sm font-medium text-slate-100">
                {HERO_CONTENT.approachIntro}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-left sm:grid-cols-2">
                {HERO_CONTENT.pillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE0D6]" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3.5 border-t border-white/10 pt-3 text-xs text-slate-200 sm:text-sm">
                {HERO_CONTENT.objective}{' '}
                <strong className="font-semibold text-[#E5C67E]">
                  {HERO_CONTENT.closingLine}
                </strong>
              </p>
            </div>
          </div>

          {/* Right Column: Doctor Authority Header above Instant Enquiry Form */}
          <div className="space-y-4 lg:col-span-5">
            {/* Doctor Authority Badge */}
            <div className="flex items-center gap-4 rounded-xl border border-white/15 bg-black/20 px-4 py-3 backdrop-blur-sm">
              <img
                src="/assets/dr-bharti-portrait.png"
                alt="Dr. Pankaj Bharti"
                className="h-14 w-14 shrink-0 rounded-lg object-cover object-top ring-2 ring-[#C89A3E]/60"
              />
              <div>
                <p className="flex items-center gap-1.5 text-sm font-bold text-white sm:text-base">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5C67E]" />
                  Dr. Pankaj Bharti
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  24+ Years of Clinical Experience &bull; Holistic Corrective Programme
                </p>
              </div>
            </div>

            <div
              id="hero-form"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 text-slate-800 shadow-2xl sm:p-6"
            >
              <AssessmentForm
                compact
                source="hero"
                title="Book My Knee Assessment"
                subtitle="Take the first step towards understanding your condition. No obligation to enrol."
                submitLabel="Book My Knee Assessment"
                onSuccess={onFormSuccess}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
