import {
  Compass,
  Dumbbell,
  Activity,
  Scale,
  Footprints,
  HeartPulse,
} from 'lucide-react';
import { SIX_FACTORS_CONTENT } from '../data/content';

const ICONS = {
  align: Compass,
  muscle: Dumbbell,
  mobility: Activity,
  weight: Scale,
  walk: Footprints,
  health: HeartPulse,
} as const;

export function SixFactorsSection() {
  return (
    <section className="border-y border-slate-200/80 bg-[#0B2D48] py-9 text-white sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {SIX_FACTORS_CONTENT.heading}
          </h2>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-200 sm:text-base">
            {SIX_FACTORS_CONTENT.intro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_FACTORS_CONTENT.factors.map((factor) => {
            const Icon = ICONS[factor.icon as keyof typeof ICONS] || Activity;
            return (
              <article
                key={factor.number}
                className="flex flex-col rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition hover:border-[#E5C67E]/50 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0E3B33] text-[#E5C67E] ring-1 ring-[#E5C67E]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-white/25">
                    {factor.number}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{factor.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {factor.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
