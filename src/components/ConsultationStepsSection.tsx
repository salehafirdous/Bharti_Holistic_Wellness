import { CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { STEPS_CONTENT } from '../data/content';

interface ConsultationStepsSectionProps {
  onOpenBooking: () => void;
}

export function ConsultationStepsSection({ onOpenBooking }: ConsultationStepsSectionProps) {
  return (
    <section
      id="consultation-steps"
      className="border-y border-slate-200/80 bg-[#F4F7F9] py-9 sm:py-11"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {STEPS_CONTENT.heading}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{STEPS_CONTENT.subheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {STEPS_CONTENT.steps.map((item) => (
            <div
              key={item.step}
              className="card-elevated flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#0E3B33] px-3 py-1 text-xs font-bold tracking-wider text-[#E5C67E]">
                  {item.step}
                </span>
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-[#0B2D48]">{item.title}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                {item.intro}
              </p>
              <ul className="mt-3 flex-1 space-y-2.5">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              {item.note && (
                <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#FAF8F3] p-3 text-xs font-medium text-[#0E3B33] ring-1 ring-[#C89A3E]/30">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#C89A3E]" />
                  <span>{item.note}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="space-y-1 text-sm sm:text-base">
            <p className="font-bold text-[#0B2D48]">{STEPS_CONTENT.closing[0]}</p>
            <p className="text-slate-600">{STEPS_CONTENT.closing[1]}</p>
          </div>
          <button
            type="button"
            onClick={onOpenBooking}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0E3B33] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#092822]"
          >
            {STEPS_CONTENT.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
