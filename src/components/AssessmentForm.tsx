import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Calendar, ShieldCheck, Loader2 } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

interface AssessmentFormProps {
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  compact?: boolean;
  onSuccess?: (summary?: { fullName: string; consultationMode: string; oaGrade: string }) => void;
  source?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  consultationMode: 'In-Person (Lucknow)' | 'Online Consultation';
  oaGrade: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  phone: '',
  email: '',
  city: '',
  consultationMode: 'In-Person (Lucknow)',
  oaGrade: 'Not sure / X-ray not taken yet',
  message: '',
};

export function AssessmentForm({
  title = 'Book Your Knee Assessment',
  subtitle = 'Share your details and our team will contact you to schedule your consultation.',
  submitLabel = 'Book My Knee Assessment',
  compact = false,
  onSuccess,
  source = 'hero',
}: AssessmentFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'preview' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!validate()) return;

    setStatus('submitting');

    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const city = form.city.trim();
    const message = form.message.trim();
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
    });

    const descriptionLines = [
      `Patient Name: ${fullName}`,
      `Phone: ${phone}`,
      `City / Locality: ${city || 'Not provided'}`,
      `Consultation Preference: ${form.consultationMode}`,
      `Knee Condition / X-Ray Stage: ${form.oaGrade}`,
      email ? `Email: ${email}` : null,
      message ? `Knee Concern: ${message}` : null,
      `Source: Dr. Pankaj Bharti Knee Care Landing Page (${source})`,
      `Submission Time: ${submittedAt}`,
    ].filter(Boolean);

    const payload = {
      name: fullName,
      phone,
      opportunity: CLINIC_CONFIG.crmOpportunity,
      company_id: CLINIC_CONFIG.crmCompanyId,
      email_from: email,
      contact_name: fullName,
      city,
      description: descriptionLines.join('\n'),
    };

    if (!CLINIC_CONFIG.formEndpoint) {
      // Transparent preview mode when no backend endpoint is configured yet
      await new Promise((resolve) => setTimeout(resolve, 450));
      setStatus('preview');
      onSuccess?.({
        fullName,
        consultationMode: form.consultationMode,
        oaGrade: form.oaGrade,
      });
      return;
    }

    try {
      const response = await fetch(CLINIC_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Unable to submit your request right now. Please try again shortly.');
      }

      setStatus('submitted');
      setForm(INITIAL_STATE);
      onSuccess?.({
        fullName,
        consultationMode: form.consultationMode,
        oaGrade: form.oaGrade,
      });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong while submitting. Please try again.'
      );
    }
  };

  if (status === 'submitted' || status === 'preview') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-slate-900">
          {status === 'submitted'
            ? 'Assessment Request Received'
            : 'Form Validated (Integration Pending)'}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {status === 'submitted'
            ? 'Thank you for reaching out to Dr. Pankaj Bharti’s Holistic Wellness. Our team will contact you to understand your requirements and schedule your consultation.'
            : 'Your enquiry details passed validation cleanly. To deliver live submissions, configure the clinic API/webhook URL in src/config/clinic.ts before domain launch.'}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            if (status === 'preview') setForm(INITIAL_STATE);
          }}
          className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#0E3B33] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#092822]"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 focus:ring-[#147A74]/30 focus:border-[#147A74]';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-3' : 'space-y-4'}
      aria-label="Knee Assessment Appointment Form"
    >
      <div className="mb-1">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#147A74]">
          <Calendar className="h-3.5 w-3.5" />
          <span>Consultation Enquiry</span>
        </div>
        <h3 className="mt-1 text-xl font-bold text-[#0B2D48]">{title}</h3>
        {subtitle && <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{subtitle}</p>}
      </div>

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`name-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`name-${source}`}
            type="text"
            required
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={`${inputBase} ${errors.fullName ? 'border-red-400' : 'border-slate-300'}`}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor={`phone-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id={`phone-${source}`}
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-slate-300'}`}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor={`city-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            City / Locality
          </label>
          <input
            id={`city-${source}`}
            type="text"
            placeholder="e.g. Hazratganj, Lucknow"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className={`${inputBase} border-slate-300`}
          />
        </div>

        <div>
          <label htmlFor={`mode-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            Consultation Preference
          </label>
          <select
            id={`mode-${source}`}
            value={form.consultationMode}
            onChange={(e) =>
              setForm({
                ...form,
                consultationMode: e.target.value as FormState['consultationMode'],
              })
            }
            className={`${inputBase} border-slate-300`}
          >
            <option value="In-Person (Lucknow)">In-Person (Lucknow)</option>
            <option value="Online Consultation">Online Consultation</option>
          </select>
        </div>

        <div>
          <label htmlFor={`grade-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            Knee Condition / X-Ray Stage
          </label>
          <select
            id={`grade-${source}`}
            value={form.oaGrade}
            onChange={(e) => setForm({ ...form, oaGrade: e.target.value })}
            className={`${inputBase} border-slate-300`}
          >
            <option>Not sure / X-ray not taken yet</option>
            <option>Grade 2 – Mild Osteoarthritis</option>
            <option>Grade 3 – Moderate to Severe Osteoarthritis</option>
            <option>Grade 4 – Severe Osteoarthritis</option>
            <option>Advised Knee Replacement</option>
            <option>Bow Legs / Knock Knees</option>
          </select>
        </div>

        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`email-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
              Email Address <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id={`email-${source}`}
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-slate-300'}`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor={`msg-${source}`} className="mb-1 block text-xs font-semibold text-slate-700">
            Brief Description of Knee Concern <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id={`msg-${source}`}
            rows={compact ? 2 : 3}
            placeholder="Share pain duration, difficulty walking/stairs, or previous treatments..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${inputBase} resize-none border-slate-300`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0E3B33] px-5 py-3 text-sm font-bold tracking-wide text-white shadow-sm transition hover:bg-[#092822] focus:outline-none focus:ring-2 focus:ring-[#C89A3E] focus:ring-offset-2 disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Request...
          </>
        ) : (
          submitLabel
        )}
      </button>

      <div className="flex items-start gap-2 pt-0.5 text-[11px] leading-snug text-slate-500">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#147A74]" />
        <span>
          Online and in-person consultations available. No obligation to enrol in any treatment programme
        </span>
      </div>
    </form>
  );
}
