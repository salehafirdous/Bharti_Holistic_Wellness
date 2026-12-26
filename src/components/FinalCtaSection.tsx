import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { FINAL_CTA_CONTENT } from '../data/content';

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export function FinalCtaSection({ onOpenBooking }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#092822] via-[#0E3B33] to-[#0B2D48] py-9 text-white sm:py-11">
      <div className="relative mx-auto w-full px-4 text-center sm:px-6 lg:px-10 xl:px-12">
        <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
          {FINAL_CTA_CONTENT.heading}
        </h2>

        <div className="mx-auto mt-6 max-w-5xl space-y-2.5 text-sm leading-relaxed text-slate-200 sm:text-base">
          {FINAL_CTA_CONTENT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-5xl rounded-2xl border border-white/15 bg-white/5 p-6 text-left backdrop-blur-sm">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FINAL_CTA_CONTENT.commitments.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-100">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE0D6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-sm font-extrabold tracking-widest text-[#E5C67E] sm:text-base">
          {FINAL_CTA_CONTENT.tagline}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-slate-200">
          {FINAL_CTA_CONTENT.subLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        <h3 className="font-display mt-6 text-xl font-bold text-white sm:text-2xl">
          {FINAL_CTA_CONTENT.ctaHeading}
        </h3>

        <button
          type="button"
          onClick={onOpenBooking}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-[#C89A3E] px-7 py-4 text-sm font-bold text-[#092822] shadow-lg transition hover:bg-[#d6a84b] sm:text-base"
        >
          {FINAL_CTA_CONTENT.ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="mx-auto mt-4 max-w-xl text-xs text-slate-300">
          {FINAL_CTA_CONTENT.ctaNote}
        </p>
      </div>
    </section>
  );
}
