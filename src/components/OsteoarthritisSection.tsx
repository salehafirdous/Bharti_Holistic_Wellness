import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { OSTEOARTHRITIS_CONTENT } from '../data/content';

interface OsteoarthritisSectionProps {
  onOpenBooking: () => void;
}

const BADGE_STYLES: Record<string, string> = {
  teal: 'bg-[#147A74]/10 text-[#147A74] border-[#147A74]/30',
  gold: 'bg-[#C89A3E]/15 text-[#8A6518] border-[#C89A3E]/40',
  navy: 'bg-[#0B2D48]/10 text-[#0B2D48] border-[#0B2D48]/30',
};

export function OsteoarthritisSection({ onOpenBooking }: OsteoarthritisSectionProps) {
  return (
    <section id="osteoarthritis" className="bg-white py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {OSTEOARTHRITIS_CONTENT.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base lg:whitespace-nowrap">
            {OSTEOARTHRITIS_CONTENT.intro}
          </p>
        </div>

        {/* Client-provided 4-Stage Visual Progression Strip */}
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-[#C89A3E]/30 bg-[#FAF8F3] p-3 shadow-sm sm:p-4">
          <img
            src="/assets/knee-stages-strip.png"
            alt="Knee osteoarthritis progression from Early to Moderate, Advanced, and Severe"
            className="mx-auto w-full rounded-xl object-contain"
          />
          <p className="mt-2.5 text-center text-xs text-slate-500">
            Educational illustration showing progressive knee joint changes. Clinical decisions require individual examination.
          </p>
        </div>

        {/* Grade 2, 3, 4 Detailed Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OSTEOARTHRITIS_CONTENT.grades.map((item) => (
            <article
              key={item.grade}
              className="card-elevated card-elevated-hover flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="flex items-center gap-4 border-b border-slate-100 bg-[#FAF8F3] p-5">
                <img
                  src={item.image}
                  alt={`${item.grade} - ${item.label}`}
                  className="h-18 w-18 shrink-0 rounded-full object-cover ring-2 ring-[#C89A3E]/60"
                />
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wider ${BADGE_STYLES[item.badgeTone]}`}
                  >
                    {item.grade}
                  </span>
                  <h3 className="mt-1.5 text-base font-bold text-[#0B2D48] sm:text-lg">
                    {item.label}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-medium leading-relaxed text-slate-700">
                  {item.summary}
                </p>
                <p className="mt-4 text-xs font-semibold text-[#0E3B33] sm:text-sm">
                  {item.subhead}
                </p>
                <ul className="mt-3 space-y-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {item.footnote && (
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-[#0E3B33]">
                    {item.footnote}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-amber-300/80 bg-amber-50 p-5 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="leading-relaxed">{OSTEOARTHRITIS_CONTENT.importantNote}</p>
        </div>

        {/* Closing Callout */}
        <div className="mt-8 rounded-2xl bg-[#0E3B33] p-6 text-center text-white sm:p-8">
          <h3 className="font-display text-xl font-bold sm:text-2xl">
            {OSTEOARTHRITIS_CONTENT.closingHeading}
          </h3>
          <p className="mt-2 text-sm text-slate-200 sm:text-base">
            {OSTEOARTHRITIS_CONTENT.closingSub}
          </p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C89A3E] px-6 py-3.5 text-sm font-bold text-[#092822] transition hover:bg-[#d6a84b]"
          >
            {OSTEOARTHRITIS_CONTENT.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
