import { ArrowDown, CheckCircle2, XCircle } from 'lucide-react';
import { BELIEFS_CONTENT } from '../data/content';

export function BeliefsSection() {
  return (
    <section className="border-y border-slate-200/80 bg-[#F4F7F9] py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, Two Common Beliefs & Question Reframe */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-bold leading-snug text-[#0B2D48] sm:text-3xl lg:text-4xl">
                {BELIEFS_CONTENT.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {BELIEFS_CONTENT.intro}
              </p>

              <div className="mt-5 space-y-3.5">
                {BELIEFS_CONTENT.beliefs.map((belief) => (
                  <div
                    key={belief.label}
                    className="rounded-xl border-l-4 border-rose-500 bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200/80"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-700">
                      <XCircle className="h-3.5 w-3.5" />
                      {belief.label}
                    </div>
                    <p className="font-display mt-1.5 text-base font-semibold leading-snug text-slate-900 sm:text-lg">
                      {belief.quote}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Reframe Card */}
            <div className="rounded-2xl bg-[#0B2D48] p-5 text-white shadow-md sm:p-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Instead of only asking
                </p>
                <p className="mt-1 text-sm font-medium text-slate-100 line-through decoration-rose-400/80 sm:text-base">
                  {BELIEFS_CONTENT.reframeOld}
                </p>
              </div>

              <div className="my-3 flex items-center gap-2">
                <span className="h-px flex-1 bg-white/15" />
                <ArrowDown className="h-4 w-4 text-[#E5C67E]" />
                <span className="h-px flex-1 bg-white/15" />
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#E5C67E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  The Important Question Is
                </p>
                <p className="font-display mt-1.5 text-base font-bold leading-snug text-white sm:text-lg">
                  {BELIEFS_CONTENT.reframeNew}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 8 Clinical Factors Panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B2D48] sm:text-2xl">
                  {BELIEFS_CONTENT.bridgeTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {BELIEFS_CONTENT.bridgeBody}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {BELIEFS_CONTENT.factors.map((factor, idx) => (
                    <li
                      key={factor}
                      className="flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-[#FAF8F3] px-4 py-3.5 transition hover:border-[#147A74]/40 hover:bg-white"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0E3B33] text-xs font-extrabold text-[#E5C67E]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold leading-snug text-slate-800">
                        {factor}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-200/80 pt-5">
                <div className="space-y-1.5 text-sm leading-relaxed text-slate-600">
                  {BELIEFS_CONTENT.insight.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="rounded-lg bg-[#0E3B33]/8 px-4 py-3 text-sm font-bold text-[#0E3B33]">
                  {BELIEFS_CONTENT.conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
