import { CheckCircle2, Quote, Award } from 'lucide-react';
import { DOCTOR_CONTENT } from '../data/content';

export function DoctorSection() {
  return (
    <section id="doctor" className="bg-white py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {DOCTOR_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-[#FAF8F3] shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="relative bg-gradient-to-b from-[#0E3B33] to-[#092822] lg:col-span-5">
              <img
                src="/assets/dr-bharti-portrait.png"
                alt="Dr. Pankaj Bharti - Holistic Physician"
                className="h-full min-h-[340px] w-full object-cover object-[24%_top]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#092822]/95 via-[#092822]/60 to-transparent p-6 text-white">
                <p className="font-display text-2xl font-bold">{DOCTOR_CONTENT.name}</p>
                <p className="mt-1 text-xs font-medium text-[#E5C67E] sm:text-sm">
                  {DOCTOR_CONTENT.credentials}
                </p>
              </div>
            </div>

            {/* Bio & Philosophy Column */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0E3B33]/10 px-3 py-1 text-xs font-bold text-[#0E3B33]">
                <Award className="h-3.5 w-3.5 text-[#C89A3E]" />
                24+ Years of Clinical Experience
              </div>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {DOCTOR_CONTENT.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-[#0B2D48]">
                  {DOCTOR_CONTENT.emphasisTitle}
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {DOCTOR_CONTENT.emphasis.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700">
                {DOCTOR_CONTENT.programmeLine}
              </p>

              {/* Philosophy Quote */}
              <blockquote className="mt-6 rounded-2xl border-l-4 border-[#C89A3E] bg-[#0B2D48] p-5 text-white">
                <Quote className="h-5 w-5 text-[#E5C67E]" />
                <p className="font-display mt-2 text-lg font-semibold leading-snug sm:text-xl">
                  {DOCTOR_CONTENT.quote}
                </p>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  {DOCTOR_CONTENT.closing}
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
