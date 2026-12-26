import { MapPin, Video, ArrowRight, Clock, Navigation } from 'lucide-react';
import { LOCATION_CONTENT } from '../data/content';
import { CLINIC_CONFIG } from '../config/clinic';

interface LocationSectionProps {
  onOpenBooking: () => void;
}

const MAPS_URL =
  "https://www.google.com/maps/search/Dr+Bharti's+Holistic+Wellness+26-11+Wazir+Hasan+Road+Block+I+Gokhale+Vihar+Hazratganj+Lucknow+Uttar+Pradesh+226001/@26.8595171,80.9592236,17z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D";

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=26.8595171,80.9592236&t=&z=17&ie=UTF8&iwloc=&output=embed';

export function LocationSection({ onOpenBooking }: LocationSectionProps) {
  return (
    <section
      id="location"
      className="border-t border-slate-200/80 bg-[#F4F7F9] py-9 sm:py-11"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Clinic Details & Online Option */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0E3B33] to-[#0B2D48] p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {LOCATION_CONTENT.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {LOCATION_CONTENT.intro}
                </p>

                {/* Address & Hours */}
                <div className="mt-6 space-y-3 rounded-xl border border-white/15 bg-white/5 p-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C67E]" />
                    <div className="text-sm leading-relaxed text-slate-100">
                      <p className="font-bold text-white">{CLINIC_CONFIG.clinicName}</p>
                      <p className="mt-0.5 text-slate-200">{CLINIC_CONFIG.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 border-t border-white/10 pt-3 text-sm text-slate-100">
                    <Clock className="h-4 w-4 shrink-0 text-[#E5C67E]" />
                    <span>Consultation Hours: {CLINIC_CONFIG.consultationHours}</span>
                  </div>
                </div>

                {/* Online Consultation Note */}
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#5CE0D6]/25 bg-black/20 p-4">
                  <Video className="mt-0.5 h-5 w-5 shrink-0 text-[#5CE0D6]" />
                  <div className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                    <p className="font-bold text-white">{LOCATION_CONTENT.onlineTitle}</p>
                    <p className="mt-0.5">{LOCATION_CONTENT.onlineDesc}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C89A3E] px-5 py-3 text-sm font-bold text-[#092822] shadow-md transition hover:bg-[#d6a84b]"
                >
                  {LOCATION_CONTENT.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Navigation className="h-4 w-4 text-[#E5C67E]" />
                  Directions
                </a>
              </div>
            </div>

            {/* Right Side: Interactive Map + Areas Served Strip */}
            <div className="flex flex-col lg:col-span-7">
              <div className="relative min-h-[290px] w-full flex-1 bg-slate-100 sm:min-h-[340px]">
                <iframe
                  title="Dr. Bharti's Holistic Wellness Lucknow Location Map"
                  src={MAPS_EMBED_URL}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="border-t border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <p className="text-sm font-bold text-[#0B2D48]">
                    {LOCATION_CONTENT.areasTitle}
                  </p>
                  <p className="text-xs text-slate-500">{LOCATION_CONTENT.outsideNote}</p>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-5">
                  {LOCATION_CONTENT.areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 sm:text-sm"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#147A74]" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
