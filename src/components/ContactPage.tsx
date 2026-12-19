import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { CONTACT_INFO, CORE_SERVICES } from '../data/siteData';

interface ContactPageProps {
  prefillService?: string | null;
}

interface FormState {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const SERVICE_OPTIONS = [
  ...CORE_SERVICES.map((s) => s.title),
  'Annual / Seasonal Condition Monitoring Program',
  'General Technical Consultation / Presentation',
];

export function ContactPage({ prefillService }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    serviceRequired: prefillService || SERVICE_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<FormState | null>(null);

  useEffect(() => {
    if (prefillService) {
      setForm((prev) => ({ ...prev, serviceRequired: prefillService }));
    }
  }, [prefillService]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (data.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!data.message.trim()) {
      nextErrors.message = 'Please describe your equipment or service requirement.';
    }
    return nextErrors;
  };

  const buildFormattedBody = (data: FormState) =>
    [
      'New Service Enquiry — Omega Consultants',
      '----------------------------------------',
      `Name: ${data.name}`,
      `Company / Plant: ${data.companyName || 'Not specified'}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Service Required: ${data.serviceRequired}`,
      '',
      'Message:',
      data.message,
    ].join('\n');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedPayload({ ...form });
  };

  const getMailtoHref = (data: FormState) => {
    const subject = encodeURIComponent(
      `Enquiry: ${data.serviceRequired} — ${data.companyName || data.name}`
    );
    const body = encodeURIComponent(buildFormattedBody(data));
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const getWhatsAppHref = (data?: FormState) => {
    const text = data
      ? encodeURIComponent(buildFormattedBody(data))
      : encodeURIComponent(
          'Hello Omega Consultants, I would like to enquire about your condition monitoring, balancing, alignment, or NDT services.'
        );
    return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${text}`;
  };

  return (
    <div className="pt-16 sm:pt-20">
      {/* Banner */}
      <section className="relative bg-[#0F293A] text-white py-20 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-precision-grid-dark opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-medium text-[#E6A825] mb-3">Kolhapur Office</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white mb-5">
              Contact Omega Consultants
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Reach out for annual or seasonal condition monitoring contracts, in-situ balancing,
              laser shaft alignment, NDT inspection (UT, MPI, DP), stress relieving, or boiler
              thickness surveys.
            </p>
          </motion.div>
        </div>
        <div className="h-1 w-full omega-accent-rule absolute bottom-0 left-0" aria-hidden="true" />
      </section>

      {/* Contact Details & Form */}
      <section className="bg-[#F7F9FB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Info Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-8 space-y-6">
                <h2 className="font-display font-bold text-2xl text-[#0F293A]">
                  Direct Contact Details
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                      <User className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Proprietor</p>
                      <p className="font-display font-bold text-lg text-[#0F293A]">
                        {CONTACT_INFO.contactPerson}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500">Mobile &amp; Telephone</p>
                      <a
                        href={CONTACT_INFO.phonePrimaryHref}
                        className="block font-mono font-semibold text-sm sm:text-base text-[#0F293A] hover:text-[#0B74A8] tabular-nums"
                      >
                        {CONTACT_INFO.phonePrimary}
                      </a>
                      <a
                        href={CONTACT_INFO.phoneSecondaryHref}
                        className="block font-mono font-semibold text-sm sm:text-base text-[#0F293A] hover:text-[#0B74A8] tabular-nums"
                      >
                        {CONTACT_INFO.phoneSecondary}
                      </a>
                      <a
                        href={CONTACT_INFO.landlineHref}
                        className="block font-mono text-xs text-slate-500 hover:text-[#0B74A8] tabular-nums"
                      >
                        Tele: {CONTACT_INFO.landline}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Email</p>
                      <a
                        href={CONTACT_INFO.emailHref}
                        className="font-medium text-base text-[#0F293A] hover:text-[#0B74A8] break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#E8F4FA] text-[#0B74A8] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Address</p>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {CONTACT_INFO.addressLine1}
                        <br />
                        {CONTACT_INFO.addressLine2}
                        <br />
                        {CONTACT_INFO.addressLine3}
                      </p>
                      <a
                        href={CONTACT_INFO.mapsShareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B74A8] hover:text-[#085E8A] mt-1.5"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#15803D] text-white font-display font-semibold text-sm rounded-md hover:bg-[#166534] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phonePrimaryHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#0F293A] text-white font-display font-semibold text-sm rounded-md hover:bg-[#163A50] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#E6A825]" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                </div>

                <a
                  href={CONTACT_INFO.brochurePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 border border-slate-300 rounded-md text-xs font-medium text-[#0F293A] hover:border-[#0B74A8] hover:text-[#0B74A8] transition-colors"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Download Introductory Profile (PDF)</span>
                </a>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-9">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F293A] mb-2">
                  Send a Service Enquiry
                </h2>
                <p className="text-sm text-slate-600 mb-7">
                  Enter your plant and equipment details. Your message is prepared for instant
                  sending via email or WhatsApp to {CONTACT_INFO.contactPerson}.
                </p>

                {submittedPayload ? (
                  <div className="rounded-xl bg-[#EEF4F8] border border-slate-200 p-6 space-y-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <h3 className="font-display font-bold text-xl text-[#0F293A]">
                          Enquiry Ready to Dispatch
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">
                          Select your preferred channel below to send this directly to{' '}
                          {CONTACT_INFO.email} or WhatsApp.
                        </p>
                      </div>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 p-4 text-sm text-slate-700 space-y-1.5">
                      <p><strong className="text-[#0F293A]">Name:</strong> {submittedPayload.name}</p>
                      {submittedPayload.companyName && (
                        <p><strong className="text-[#0F293A]">Plant:</strong> {submittedPayload.companyName}</p>
                      )}
                      <p><strong className="text-[#0F293A]">Service:</strong> {submittedPayload.serviceRequired}</p>
                      <p><strong className="text-[#0F293A]">Contact:</strong> {submittedPayload.phone} · {submittedPayload.email}</p>
                      <p className="pt-2 border-t border-slate-100 whitespace-pre-line">
                        {submittedPayload.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={getMailtoHref(submittedPayload)}
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B74A8] text-white font-display font-semibold text-sm rounded-md hover:bg-[#085E8A]"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Send via Email</span>
                      </a>
                      <a
                        href={getWhatsAppHref(submittedPayload)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#15803D] text-white font-display font-semibold text-sm rounded-md hover:bg-[#166534]"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedPayload(null)}
                        className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0F293A] cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="c-name" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="c-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your name"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8] ${
                            errors.name ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="c-company" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                          Factory / Company Name
                        </label>
                        <input
                          id="c-company"
                          type="text"
                          value={form.companyName}
                          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                          placeholder="Sugar mill, power plant, or industry"
                          className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="c-email" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                          Email *
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="name@company.com"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8] ${
                            errors.email ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="c-phone" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+91 98XXXXXXXX"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8] ${
                            errors.phone ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="c-service" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                        Service Required
                      </label>
                      <select
                        id="c-service"
                        value={form.serviceRequired}
                        onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm rounded-md border border-slate-300 bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="c-message" className="block text-xs font-semibold text-[#0F293A] mb-1.5">
                        Equipment &amp; Requirement Details *
                      </label>
                      <textarea
                        id="c-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Share machinery list (mill turbine, ID/FD fan, planetary gearbox, boiler parts), plant location, and preferred schedule..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-md border bg-white text-[#0F293A] focus:outline-none focus:ring-2 focus:ring-[#0B74A8] ${
                          errors.message ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0B74A8] text-white font-display font-semibold text-sm rounded-md hover:bg-[#085E8A] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Prepare Enquiry</span>
                      </button>
                      <p className="text-xs text-slate-500">
                        Sends to {CONTACT_INFO.email} or WhatsApp.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Embedded Kolhapur Map */}
          <div className="mt-10 bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-lg text-[#0F293A]">
                  Omega Consultants — Kolhapur Office
                </h2>
                <p className="text-xs text-slate-500">{CONTACT_INFO.fullAddress}</p>
              </div>
              <a
                href={CONTACT_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-display font-semibold bg-[#0F293A] text-white rounded-md hover:bg-[#163A50] whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E6A825]" aria-hidden="true" />
                <span>Open Directions</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
            <div className="w-full h-[360px] bg-slate-100">
              <iframe
                title="Omega Consultants Kolhapur Location Map"
                src={CONTACT_INFO.mapsEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
