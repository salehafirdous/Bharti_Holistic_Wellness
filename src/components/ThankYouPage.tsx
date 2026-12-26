import {
  CheckCircle2,
  ArrowLeft,
  Clock,
  MapPin,
  FileText,
  PhoneCall,
  CalendarCheck,
  Navigation,
  ShieldAlert,
} from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { MEDICAL_DISCLAIMER } from '../data/content';

export interface SubmittedSummary {
  fullName?: string;
  consultationMode?: string;
  oaGrade?: string;
}

interface ThankYouPageProps {
  onBackHome: () => void;
  summary: SubmittedSummary | null;
}

const MAPS_URL =
  "https://www.google.com/maps/search/Dr+Bharti's+Holistic+Wellness+26-11+Wazir+Hasan+Road+Block+I+Gokhale+Vihar+Hazratganj+Lucknow+Uttar+Pradesh+226001/@26.8595171,80.9592236,17z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

export function ThankYouPage({ onBackHome, summary }: ThankYouPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7F9] text-slate-800">
      {/* Minimal Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-18 w-full items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10 xl:px-12">
          <button
            type="button"
            onClick={onBackHome}
            className="flex shrink-0 items-center focus:outline-none"
          >
            <img
              src="/assets/dr-bharti-logo.png"
              alt={CLINIC_CONFIG.clinicName}
              className="h-11 w-auto object-contain sm:h-12"
            />
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#0B2D48] transition hover:border-[#0E3B33] hover:bg-slate-50 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </header>

      {/* Main Confirmation Section */}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          {/* Top Brand Confirmation Banner */}
          <div className="bg-gradient-to-br from-[#092822] via-[#0E3B33] to-[#0B2D48] px-6 py-10 text-center text-white sm:px-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C89A3E]/20 ring-2 ring-[#E5C67E]">
              <CheckCircle2 className="h-9 w-9 text-[#E5C67E]" />
            </div>

            <h1 className="font-display mt-5 text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
              Thank You{summary?.fullName ? `, ${summary.fullName}` : ''}!
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Your knee assessment enquiry has been received by{' '}
              <strong className="font-semibold text-white">{CLINIC_CONFIG.clinicName}</strong>. Our
              team will contact you to understand your requirements and help schedule your
              consultation.
            </p>

            {(summary?.consultationMode || summary?.oaGrade) && (
              <div className="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-2.5 text-xs">
                {summary.consultationMode && (
                  <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-semibold text-[#E5C67E]">
                    {summary.consultationMode}
                  </span>
                )}
                {summary.oaGrade && (
                  <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-medium text-slate-100">
                    {summary.oaGrade}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Body: What Happens Next + Clinic Details */}
          <div className="p-6 sm:p-8 lg:p-10">
            <h2 className="text-center text-lg font-bold text-[#0B2D48] sm:text-xl">
              What Happens Next?
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F3] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E3B33] text-[#E5C67E]">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0B2D48]">
                  1. Team Callback
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Our team will reach out during consultation hours ({CLINIC_CONFIG.consultationHours}) to confirm your preferred slot.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F3] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E3B33] text-[#E5C67E]">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0B2D48]">
                  2. Keep Reports Ready
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Please keep your latest knee X-rays, MRI reports (if available), and current prescriptions ready.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#FAF8F3] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E3B33] text-[#E5C67E]">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-3.5 text-sm font-bold text-[#0B2D48]">
                  3. Informed Consultation
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  Understand your condition and all appropriate options. No obligation to enrol in any treatment programme.
                </p>
              </div>
            </div>

            {/* Clinic Info Strip */}
            <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-[#F4F7F9] p-5 sm:flex-row sm:items-center">
              <div className="space-y-1.5 text-sm text-slate-700">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#147A74]" />
                  <span>{CLINIC_CONFIG.address}</span>
                </p>
                <p className="flex items-center gap-2 text-xs font-semibold text-[#0E3B33] sm:text-sm">
                  <Clock className="h-4 w-4 shrink-0 text-[#C89A3E]" />
                  <span>Consultation Hours: {CLINIC_CONFIG.consultationHours}</span>
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0E3B33]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#0E3B33] transition hover:bg-[#0E3B33] hover:text-white sm:text-sm"
                >
                  <Navigation className="h-4 w-4" />
                  Directions
                </a>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0E3B33] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#092822] sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Disclaimer */}
      <footer className="bg-[#051524] py-6 text-slate-300">
        <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C67E]">
              <ShieldAlert className="h-4 w-4" />
              Medical Disclaimer
            </div>
            <div className="mt-2 space-y-1 text-[11px] leading-relaxed text-slate-300 sm:text-xs">
              {MEDICAL_DISCLAIMER.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {CLINIC_CONFIG.clinicName}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
