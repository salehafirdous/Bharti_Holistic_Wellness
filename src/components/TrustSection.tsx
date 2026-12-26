import {
  ArrowRight,
  Award,
  Users,
  ScanSearch,
  ShieldCheck,
  HeartPulse,
  Activity,
  Video,
} from 'lucide-react';
import { TRUST_CONTENT } from '../data/content';

interface TrustSectionProps {
  onOpenBooking: () => void;
}

const FEATURE_ICONS = [
  Award,
  Users,
  ScanSearch,
  ShieldCheck,
  HeartPulse,
  Activity,
  Video,
];

export function TrustSection({ onOpenBooking }: TrustSectionProps) {
  return (
    <section id="why-choose" className="border-b border-slate-200/80 bg-[#F4F7F9] py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold leading-snug text-[#0B2D48] sm:text-3xl lg:text-4xl">
              {TRUST_CONTENT.heading}
            </h2>
            <p className="mt-4 text-base font-semibold text-[#0E3B33] sm:text-lg">
              {TRUST_CONTENT.subheading}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {TRUST_CONTENT.lead}
            </p>

            <div className="my-6 h-0.5 w-16 bg-[#C89A3E]" />

            <p className="font-display text-base font-semibold leading-relaxed text-[#0B2D48] sm:text-lg">
              {TRUST_CONTENT.closing}
            </p>

            <button
              type="button"
              onClick={onOpenBooking}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E3B33] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#092822]"
            >
              {TRUST_CONTENT.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Icon-Tile Grid */}
          <div className="lg:col-span-7">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#147A74]">
              What makes our approach different?
            </h3>

            <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TRUST_CONTENT.featureList.map((feature, idx) => {
                const Icon = FEATURE_ICONS[idx] || ShieldCheck;
                const isLastOdd =
                  idx === TRUST_CONTENT.featureList.length - 1 &&
                  TRUST_CONTENT.featureList.length % 2 === 1;

                return (
                  <li
                    key={feature}
                    className={`card-elevated-hover flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-2xs ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0E3B33] text-[#E5C67E]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-slate-800">
                      {feature}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
