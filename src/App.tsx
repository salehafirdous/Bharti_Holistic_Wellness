import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustSection } from './components/TrustSection';
import { EmotionalSection } from './components/EmotionalSection';
import { BeliefsSection } from './components/BeliefsSection';
import { SuitabilitySection } from './components/SuitabilitySection';
import { SixFactorsSection } from './components/SixFactorsSection';
import { ApproachSection } from './components/ApproachSection';
import { OsteoarthritisSection } from './components/OsteoarthritisSection';
import { ConsultationStepsSection } from './components/ConsultationStepsSection';
import { DoctorSection } from './components/DoctorSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { LocationSection } from './components/LocationSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { ContactFooter } from './components/ContactFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ThankYouPage, type SubmittedSummary } from './components/ThankYouPage';

const SUMMARY_STORAGE_KEY = 'dr_bharti_last_submission';

function readStoredSummary(): SubmittedSummary | null {
  try {
    const raw = sessionStorage.getItem(SUMMARY_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SubmittedSummary) : null;
  } catch {
    return null;
  }
}

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(() =>
    readStoredSummary()
  );

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleFormSuccess = (summary?: SubmittedSummary) => {
    if (summary) {
      setSubmittedSummary(summary);
      try {
        sessionStorage.setItem(SUMMARY_STORAGE_KEY, JSON.stringify(summary));
      } catch {
        // ignore storage quota errors
      }
    }
    navigateTo('/thank-you');
  };

  const scrollToHeroForm = () => {
    const formEl = document.getElementById('hero-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Focus the Full Name input cleanly once the scroll starts settling
    window.setTimeout(() => {
      const nameInput = document.getElementById('name-hero');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 550);
  };

  if (pathname === '/thank-you' || pathname === '/thank-you/') {
    return (
      <ThankYouPage
        summary={submittedSummary}
        onBackHome={() => navigateTo('/')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white pb-16 md:pb-0">
      <Navbar onOpenBooking={scrollToHeroForm} />

      <main>
        <HeroSection onFormSuccess={handleFormSuccess} />
        <TrustSection onOpenBooking={scrollToHeroForm} />
        <EmotionalSection onOpenBooking={scrollToHeroForm} />
        <BeliefsSection />
        <SuitabilitySection onOpenBooking={scrollToHeroForm} />
        <SixFactorsSection />
        <ApproachSection onOpenBooking={scrollToHeroForm} />
        <OsteoarthritisSection onOpenBooking={scrollToHeroForm} />
        <ConsultationStepsSection onOpenBooking={scrollToHeroForm} />
        <DoctorSection />
        <TestimonialsSection />
        <FaqSection />
        <LocationSection onOpenBooking={scrollToHeroForm} />
        <FinalCtaSection onOpenBooking={scrollToHeroForm} />
      </main>

      <ContactFooter />
      <MobileStickyBar onOpenBooking={scrollToHeroForm} />
    </div>
  );
}

export default App;
