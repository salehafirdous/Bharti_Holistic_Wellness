import { useState, useEffect } from 'react';
import { Menu, X, Clock, MapPin, CalendarCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Why Dr. Bharti', href: '#why-choose' },
  { label: 'Approach', href: '#approach' },
  { label: 'OA Grades', href: '#osteoarthritis' },
  { label: 'First Visit', href: '#consultation-steps' },
  { label: 'Doctor', href: '#doctor' },
  { label: 'FAQs', href: '#faqs' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md'
          : 'border-b border-slate-100 bg-white'
      }`}
    >
      {/* Top Info Bar (Manipal-style clinical utility strip) */}
      <div className="hidden bg-[#0B2D48] text-xs text-slate-100 md:block">
        <div className="mx-auto flex w-full items-center justify-between px-4 py-1.5 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E5C67E]" />
              {CLINIC_CONFIG.shortLocation}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E5C67E]" />
              Consultation Hours: {CLINIC_CONFIG.consultationHours}
            </span>
          </div>
          <span className="font-medium text-[#E5C67E]">
            Online &amp; In-Person Consultations Available
          </span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-18 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-10 xl:px-12">
        <a href="#top" className="flex shrink-0 items-center focus:outline-none">
          <img
            src="/assets/dr-bharti-logo.png"
            alt="Dr. Bharti's Holistic Wellness"
            className="h-11 w-auto object-contain sm:h-12"
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition hover:text-[#0E3B33]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <a
            href="#location"
            className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-[#0B2D48] transition hover:border-[#0B2D48] hover:bg-slate-50 lg:text-sm"
          >
            Clinic Location
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E3B33] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#092822] lg:text-sm"
          >
            <CalendarCheck className="h-4 w-4 text-[#E5C67E]" />
            Book Assessment
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0E3B33]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#location"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#0E3B33]"
            >
              Contact &amp; Location
            </a>
          </nav>
          <div className="mt-4 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E3B33] px-4 py-3 text-sm font-bold text-white"
            >
              <CalendarCheck className="h-4 w-4 text-[#E5C67E]" />
              Book My Knee Assessment
            </button>
            <p className="mt-2.5 text-center text-xs text-slate-500">
              {CLINIC_CONFIG.shortLocation} &bull; {CLINIC_CONFIG.consultationHours}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
