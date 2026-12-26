import { CheckCircle2, ShieldAlert, ArrowRight } from 'lucide-react';
import { SUITABILITY_CONTENT } from '../data/content';

interface SuitabilitySectionProps {
  onOpenBooking: () => void;
}

export function SuitabilitySection({ onOpenBooking }: SuitabilitySectionProps) {
  return (
    <section className="bg-white py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl lg:whitespace-nowrap">
            {SUITABILITY_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Checklist Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {SUITABILITY_CONTENT.criteria.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F4F7F9]/70 p-4 transition hover:border-[#147A74]/40 hover:bg-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#147A74]" />
                  <p className="text-sm leading-relaxed text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Honest Grade 4 Guidance Card */}
          <div className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C89A3E]/40 bg-[#FAF8F3] p-6 shadow-sm">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C89A3E]/15 px-3 py-1 text-xs font-bold text-[#8A6518]">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  {SUITABILITY_CONTENT.grade4Box.eyebrow}
                </div>
                <h3 className="font-display mt-4 text-xl font-bold text-[#0B2D48]">
                  {SUITABILITY_CONTENT.grade4Box.title}
                </h3>
                <p className="mt-3 text-sm font-medium text-slate-800">
                  {SUITABILITY_CONTENT.grade4Box.body}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {SUITABILITY_CONTENT.grade4Box.caution}
                </p>
                <p className="mt-4 border-t border-[#C89A3E]/30 pt-4 text-sm font-bold text-[#0E3B33]">
                  {SUITABILITY_CONTENT.grade4Box.motto}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenBooking}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E3B33] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#092822]"
              >
                {SUITABILITY_CONTENT.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
