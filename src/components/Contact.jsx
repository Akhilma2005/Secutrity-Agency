import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from './Reveal';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  message: '',
};

const VALID_SERVICES = [
  'Security & Safety',
  'House Keeping & Cleaning',
  'Facility Maintenance',
];

export function Contact({ selectedService = 'Security & Safety', onServiceChange }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryService = searchParams.get('service');
  const activeService = VALID_SERVICES.includes(queryService)
    ? queryService
    : selectedService;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const cleanPhone = form.phone.replace(/[\s\-()+]/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!activeService) {
      nextErrors.service = 'Please select a service.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide brief details about your requirements (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'service') {
      if (onServiceChange) onServiceChange(value);
      setSearchParams({ service: value }, { replace: true });
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const endpoint = siteConfig.formIntegration?.endpoint?.trim();
      const payload = { ...form, service: activeService };

      if (endpoint) {
        // Real backend submission when configured in src/config/siteConfig.js
        const response = await fetch(endpoint, {
          method: siteConfig.formIntegration.method || 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Server returned a non-OK response.');
        }

        setStatus({
          type: 'success',
          message:
            'Thank you. Your enquiry has been submitted and our team will contact you shortly.',
        });
      } else {
        // Local validation & simulated submission when no backend endpoint is configured
        await new Promise((resolve) => setTimeout(resolve, 450));
        setStatus({
          type: 'success',
          message:
            'Enquiry validated successfully. Note: Connect a form endpoint in src/config/siteConfig.js to receive live submissions, or use the WhatsApp / Email buttons directly.',
        });
      }

      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to submit your enquiry right now. Please reach us directly by phone, email, or WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.companyName}, I would like to enquire about ${activeService} services.`
  )}`;

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#164B83]">
              <span className="h-px w-8 bg-[#164B83]/40" aria-hidden="true" />
              <span>Contact Us</span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-heading)] text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-[#0B1F3A]">
              Let&apos;s Discuss Your Requirements
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#526071] leading-relaxed">
              Looking for reliable security and housekeeping services? Get in touch with our team.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Information Column */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-md bg-[#0B1F3A] text-white p-7 sm:p-8 border border-[#0B1F3A]">
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-bold text-white">
                Direct Contact Details
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Speak directly with our operations coordinator to schedule a site assessment or request a tailored service proposal.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#164B83] text-[#F5B82E]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Phone
                    </p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-0.5 block text-base font-semibold text-white hover:text-[#F5B82E] transition-colors"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#164B83] text-[#F5B82E]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Email
                    </p>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="mt-0.5 block text-base font-semibold text-white hover:text-[#F5B82E] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#164B83] text-[#F5B82E]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                      {siteConfig.contact.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#164B83] text-[#F5B82E]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Working Hours
                    </p>
                    <div className="mt-0.5 space-y-1 text-sm text-slate-200">
                      {siteConfig.contact.workingHours.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded bg-[#F5B82E] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition-colors hover:bg-[#E0A319]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-md bg-[#F3F6FA] p-7 sm:p-9 border border-slate-200"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#202A36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#164B83] ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 90000 00000"
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#202A36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#164B83] ${
                      errors.phone ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#202A36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#164B83] ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                  >
                    Select Service <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={activeService}
                    onChange={handleChange}
                    className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#202A36] focus:outline-none focus:ring-2 focus:ring-[#164B83] ${
                      errors.service ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    <option value="Security & Safety">Security &amp; Safety</option>
                    <option value="House Keeping & Cleaning">
                      House Keeping &amp; Cleaning
                    </option>
                    <option value="Facility Maintenance">Facility Maintenance</option>
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-xs text-red-600">{errors.service}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#0B1F3A] mb-1.5"
                >
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your premises, shift requirements, or housekeeping schedule..."
                  className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-[#202A36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#164B83] ${
                    errors.message ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`mt-5 flex items-start gap-3 rounded border p-4 text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <p className="leading-relaxed">{status.message}</p>
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded bg-[#0B1F3A] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#164B83] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]"
                >
                  <Send className="h-4 w-4 text-[#F5B82E]" />
                  <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                </button>
                <p className="text-xs text-[#526071]">
                  Our operations desk responds promptly during business hours.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
