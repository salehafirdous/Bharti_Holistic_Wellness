import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { EMOTIONAL_CONTENT } from '../data/content';

interface EmotionalSectionProps {
  onOpenBooking: () => void;
}

export function EmotionalSection({ onOpenBooking }: EmotionalSectionProps) {
  return (
    <section className="bg-white py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Top Row: Heading + Intro beside clean consulting photo */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold leading-snug text-[#0B2D48] sm:text-3xl lg:text-4xl">
              {EMOTIONAL_CONTENT.heading}
            </h2>

            <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {EMOTIONAL_CONTENT.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {/* 7 Situations in a compact 2-column grid */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F4F7F9] p-5">
              <h3 className="text-sm font-bold text-[#0B2D48] sm:text-base">
                {EMOTIONAL_CONTENT.situationsTitle}
              </h3>
              <ul className="mt-3.5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {EMOTIONAL_CONTENT.situations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#C89A3E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF8F3] shadow-lg">
              <img
                src="/assets/dr-bharti-consulting.png"
                alt="Dr. Pankaj Bharti consulting with a patient about knee care options"
                className="aspect-[4/4.2] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Bottom Balanced Row: Reflection & Key Question | Desires & CTA */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#C89A3E]/30 bg-[#FAF8F3] p-6 lg:grid-cols-12 lg:p-7">
          <div className="space-y-2 text-sm leading-relaxed text-slate-700 lg:col-span-6">
            {EMOTIONAL_CONTENT.reflection.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <div className="mt-3 flex items-center gap-2.5 pt-2">
              <HelpCircle className="h-5 w-5 shrink-0 text-[#0E3B33]" />
              <p className="font-display text-lg font-bold text-[#0E3B33] sm:text-xl">
                {EMOTIONAL_CONTENT.keyQuestion}
              </p>
            </div>
          </div>

          <div className="border-t border-[#C89A3E]/25 pt-5 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <ul className="space-y-2">
              {EMOTIONAL_CONTENT.desires.map((desire) => (
                <li
                  key={desire}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                  <span>{desire}</span>
                </li>
              ))}
            </ul>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
              {EMOTIONAL_CONTENT.closing}
            </p>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E3B33] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#092822] sm:w-auto"
            >
              {EMOTIONAL_CONTENT.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
