import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CONTENT } from '../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-white py-9 sm:py-11">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-[#0B2D48] sm:text-3xl lg:text-4xl">
            {FAQ_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_CONTENT.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-xl border transition ${
                  isOpen
                    ? 'border-[#0E3B33]/40 bg-white shadow-sm'
                    : 'border-slate-200 bg-[#F4F7F9]/50 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
                >
                  <span className="flex items-start gap-2.5 text-sm font-bold text-[#0B2D48] sm:text-base">
                    <span className="mt-0.5 text-xs font-extrabold text-[#147A74]">
                      Q{idx + 1}.
                    </span>
                    <span>{item.q}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0E3B33]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-700">
                    <div className="space-y-2">
                      {item.a.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                    {item.list && (
                      <ul className="mt-3 space-y-1.5 pl-4">
                        {item.list.map((li) => (
                          <li key={li} className="list-disc text-slate-700">
                            {li}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
