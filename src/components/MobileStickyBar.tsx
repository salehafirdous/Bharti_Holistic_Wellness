import { CalendarCheck, MapPin } from 'lucide-react';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export function MobileStickyBar({ onOpenBooking }: MobileStickyBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <a
          href="#location"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold text-[#0B2D48]"
        >
          <MapPin className="h-4 w-4 text-[#147A74]" />
          Clinic Info
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex flex-[1.5] items-center justify-center gap-1.5 rounded-lg bg-[#0E3B33] px-4 py-2.5 text-xs font-bold text-white shadow-sm"
        >
          <CalendarCheck className="h-4 w-4 text-[#E5C67E]" />
          Book Assessment
        </button>
      </div>
    </div>
  );
}
