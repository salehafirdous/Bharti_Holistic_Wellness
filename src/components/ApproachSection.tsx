import { useState } from 'react';
import { CheckCircle2, ArrowRight, Target } from 'lucide-react';
import { APPROACH_CONTENT } from '../data/content';

interface ApproachSectionProps {
  onOpenBooking: () => void;
}

export function ApproachSection({ onOpenBooking }: ApproachSectionProps) {
  const [activePhase, setActivePhase] = useState(0);
  const current = APPROACH_CONTENT.phases[activePhase];

  return (
    <section id="approach" className="bg-[#F4F7F9] py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {APPROACH_CONTENT.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {APPROACH_CONTENT.intro}
          </p>
        </div>

        {/* Desktop Interactive Phase Tabs + Panel */}
        <div className="mt-10 hidden lg:grid lg:grid-cols-12 lg:gap-6">
          <div className="space-y-2.5 lg:col-span-4">
            {APPROACH_CONTENT.phases.map((item, idx) => {
              const selected = idx === activePhase;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition ${
                    selected
                      ? 'border-[#0E3B33] bg-[#0E3B33] text-white shadow-md'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-[#147A74]/50'
                  }`}
                >
                  <span
                    className={`mt-0.5 rounded-md px-2 py-1 text-[10px] font-bold tracking-wider ${
                      selected
                        ? 'bg-[#C89A3E] text-[#092822]'
                        : 'bg-[#F4F7F9] text-[#147A74]'
                    }`}
                  >
                    {item.phase}
                  </span>
                  <span className="text-sm font-bold leading-snug">{item.title}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#147A74]/10 px-3 py-1 text-xs font-bold text-[#147A74]">
                  {current.phase}
                </div>
                <h3 className="font-display mt-3 text-2xl font-bold text-[#0B2D48]">
                  {current.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {current.lead}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 rounded-lg bg-[#F4F7F9] p-3 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C89A3E]/30 bg-[#FAF8F3] p-4">
                <Target className="mt-0.5 h-5 w-5 shrink-0 text-[#0E3B33]" />
                <p className="text-sm text-slate-800">
                  <strong className="font-bold text-[#0E3B33]">The objective: </strong>
                  {current.objective}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Card Grid (all 6 phases visible for easy scrolling) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {APPROACH_CONTENT.phases.map((item) => (
            <div
              key={item.phase}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="inline-block rounded-md bg-[#0E3B33] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#E5C67E]">
                {item.phase}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#0B2D48]">{item.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{item.lead}</p>
              <ul className="mt-3 space-y-1.5">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#147A74]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-700">
                <strong className="font-bold text-[#0E3B33]">Objective:</strong> {item.objective}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Summary & CTA */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <p className="text-xs font-extrabold tracking-widest text-[#0E3B33] sm:text-sm">
            {APPROACH_CONTENT.tagline}
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-xs text-slate-600 sm:text-sm">
            {APPROACH_CONTENT.disclaimer}
          </p>
          <button
            type="button"
            onClick={onOpenBooking}
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0E3B33] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#092822]"
          >
            {APPROACH_CONTENT.ctaLabel}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
