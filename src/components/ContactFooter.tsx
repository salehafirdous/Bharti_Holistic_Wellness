import { ShieldAlert } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { MEDICAL_DISCLAIMER } from '../data/content';

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-[#051524] text-slate-200">
      {/* Medical Disclaimer & Footer */}
      <div className="py-8">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C67E]">
              <ShieldAlert className="h-4 w-4" />
              Medical Disclaimer
            </div>
            <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
              {MEDICAL_DISCLAIMER.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-center text-xs text-slate-400 sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC_CONFIG.clinicName}. All rights reserved.
            </p>
            <p>Hazratganj, Lucknow, Uttar Pradesh – 226001</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
