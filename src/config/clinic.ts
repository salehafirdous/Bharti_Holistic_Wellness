/**
 * Clinic & integration configuration.
 *
 * Replace the optional values below before production launch on the client domain.
 * Phone, WhatsApp, email, and form submission endpoint are left empty intentionally
 * so no fake contact details or mock submission endpoints are published.
 */
export const CLINIC_CONFIG = {
  clinicName: "Dr. Bharti's Holistic Wellness",
  doctorName: 'Dr. Pankaj Bharti',
  credentials: 'MBBS | General Physician',
  experience: '24+ Years of Clinical Experience',
  programmeName: 'Holistic Corrective Programme',
  address:
    '26/11, Wazir Hasan Road, Block I, Gokhale Vihar, Hazratganj, Lucknow, Uttar Pradesh – 226001.',
  shortLocation: 'Hazratganj, Lucknow',
  consultationHours: '10 AM – 6 PM',
  consultationModes: 'Online & In-Person',

  /**
   * Optional direct contact details (configure once confirmed by the client).
   * UI links only render automatically when a non-empty value is supplied.
   */
  phone: '' as string,
  whatsappNumber: '' as string, // e.g. '919XXXXXXXXX' (digits only, with country code)
  email: '' as string,

  /**
   * CRM Lead Integration Configuration
   */
  formEndpoint: 'https://mysamplewebsite.in/api/crm_leads/create' as string,
  crmCompanyId: 131,
  crmOpportunity: 'Dr. Pankaj Bharti – Knee Care & Non-Surgical Treatment Assessment',
};
