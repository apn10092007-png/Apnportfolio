import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';
import { EASE_OUT, VIEWPORT_ONCE } from '@/lib/motion';
import type { Service, SiteSettings } from '@/types/portfolio';
import { HeadingReveal } from './TextReveal';

interface ContactProps {
  settings: SiteSettings;
  services: Service[];
}

const COUNTRY_CODES = [
  { label: 'India (+91)', value: '+91' },
  { label: 'United States (+1)', value: '+1' },
  { label: 'United Kingdom (+44)', value: '+44' },
  { label: 'UAE (+971)', value: '+971' },
  { label: 'Singapore (+65)', value: '+65' },
  { label: 'Australia (+61)', value: '+61' },
];

const SCOPE_OPTIONS = [
  'Landing page or portfolio website',
  'Multi-page business website',
  'Full-stack web app with admin dashboard',
  'E-commerce web application',
  'UI/UX redesign or frontend upgrade',
];

const STYLE_OPTIONS = [
  'Modern & minimal',
  'Bold & high-contrast dark theme',
  'Clean corporate / business',
  'Not sure yet — open to suggestions',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 2 weeks',
  'Within 1 month',
  'Flexible / Just exploring',
];

export function Contact({ settings, services }: ContactProps) {
  const publishedServices = services.filter((s) => s.published);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState(settings.whatsapp_country_code || '+91');
  const [whatsapp, setWhatsapp] = useState('');
  const [business, setBusiness] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(
    publishedServices[0]?.title ?? 'Full Stack Web Development'
  );
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [stylePref, setStylePref] = useState(STYLE_OPTIONS[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setServiceNeeded(detail);
    };
    window.addEventListener('portfolio:select-service', handler);
    return () => window.removeEventListener('portfolio:select-service', handler);
  }, []);

  const buildInquiryText = () =>
    [
      `Hi Aathipriyan, I'd like to discuss a project!`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `WhatsApp: ${countryCode} ${whatsapp.trim()}`,
      `Business / Project: ${business.trim() || 'N/A'}`,
      `Service Needed: ${serviceNeeded}`,
      `Project Scope: ${scope}`,
      `Design Preference: ${stylePref}`,
      `Expected Timeline: ${timeline}`,
      message.trim() ? `Details: ${message.trim()}` : '',
    ]
      .filter((line) => line !== '')
      .join('\n');

  const validate = (): boolean => {
    if (!name.trim()) {
      toast.error('Please enter your name.');
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error('Please enter a valid email address.');
      return false;
    }
    if (!whatsapp.trim() || whatsapp.replace(/\D/g, '').length < 7) {
      toast.error('Please enter a valid WhatsApp number.');
      return false;
    }
    if (!business.trim()) {
      toast.error('Please share your business or project name.');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const text = buildInquiryText();
    const cleanedOwnerPhone = settings.whatsapp_number.replace(/\D/g, '');
    const fullOwnerPhone = cleanedOwnerPhone
      ? `${settings.whatsapp_country_code.replace(/\D/g, '')}${cleanedOwnerPhone}`
      : '';

    setSubmitted(true);

    if (fullOwnerPhone) {
      const waUrl = `https://wa.me/${fullOwnerPhone}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      toast.success('Inquiry ready! Opening WhatsApp to send your message.');
    } else {
      const mailUrl = `mailto:${encodeURIComponent(settings.email)}?subject=${encodeURIComponent(
        `Project Inquiry from ${name.trim()} — ${serviceNeeded}`
      )}&body=${encodeURIComponent(text)}`;
      window.location.href = mailUrl;
      toast.success('Opening your email client to send the inquiry.');
    }
  };

  const handleEmailFallback = () => {
    if (!validate()) return;
    const text = buildInquiryText();
    const mailUrl = `mailto:${encodeURIComponent(settings.email)}?subject=${encodeURIComponent(
      `Project Inquiry from ${name.trim()} — ${serviceNeeded}`
    )}&body=${encodeURIComponent(text)}`;
    window.location.href = mailUrl;
    toast.success('Opening your email client with the inquiry details.');
  };

  const inputClasses =
    'w-full min-w-0 rounded-full border border-foreground/40 bg-card px-4 sm:px-5 py-3 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';

  const labelClasses = 'block mb-2 text-sm font-medium text-foreground';

  return (
    <section
      id="contact"
      className="py-10 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-[220px] bg-background text-foreground scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-2xl">
        <HeadingReveal
          heading="Let's Connect!"
          subtitle="Have a project in mind? Share a few details and I'll get back to you."
          className="text-center mb-8"
          headingClassName="text-3xl md:text-5xl font-bold mb-3 text-foreground"
          subtitleClassName="text-base md:text-lg text-primary"
        />

        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
          className="min-w-0 space-y-6"
        >
          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className={labelClasses}>
                Your name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className={inputClasses}
                required
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelClasses}>
                Email address *
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClasses}
                required
              />
            </div>
          </div>

          {/* WhatsApp Country Code + Number */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="contact-code" className={labelClasses}>
                Country code
              </label>
              <select
                id="contact-code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className={inputClasses}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-whatsapp" className={labelClasses}>
                WhatsApp number *
              </label>
              <input
                id="contact-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="Your WhatsApp number"
                className={inputClasses}
                required
              />
            </div>
          </div>

          {/* Business / Project Name */}
          <div>
            <label htmlFor="contact-business" className={labelClasses}>
              Business or project name *
            </label>
            <input
              id="contact-business"
              type="text"
              value={business}
              onChange={(e) => setBusiness(e.target.value)}
              placeholder="e.g. Portfolio site, E-commerce store, Client app"
              className={inputClasses}
              required
            />
          </div>

          {/* Required Service */}
          <div>
            <label htmlFor="contact-service" className={labelClasses}>
              Required service
            </label>
            <select
              id="contact-service"
              value={serviceNeeded}
              onChange={(e) => setServiceNeeded(e.target.value)}
              className={inputClasses}
            >
              {publishedServices.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          {/* Project Scope Radio Cards */}
          <div>
            <span className={labelClasses}>Project scope</span>
            <div className="grid gap-2">
              {SCOPE_OPTIONS.map((option) => {
                const selected = scope === option;
                return (
                  <label
                    key={option}
                    className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl border px-3.5 sm:px-4 py-3 text-sm leading-snug transition-colors ${
                      selected
                        ? 'border-primary bg-primary/10 dark:bg-primary/20 text-foreground font-medium'
                        : 'border-foreground/40 bg-card text-foreground/85 hover:bg-foreground/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="scope"
                      value={option}
                      checked={selected}
                      onChange={() => setScope(option)}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected ? 'border-primary bg-primary' : 'border-foreground/50'
                      }`}
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Design Style Radio Cards */}
          <div>
            <span className={labelClasses}>Design preference</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STYLE_OPTIONS.map((option) => {
                const selected = stylePref === option;
                return (
                  <label
                    key={option}
                    className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl border px-3.5 sm:px-4 py-3 text-sm leading-snug transition-colors ${
                      selected
                        ? 'border-primary bg-primary/10 dark:bg-primary/20 text-foreground font-medium'
                        : 'border-foreground/40 bg-card text-foreground/85 hover:bg-foreground/10'
                    }`}
                  >
                    <input
                      type="radio"
                      name="stylePref"
                      value={option}
                      checked={selected}
                      onChange={() => setStylePref(option)}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        selected ? 'border-primary bg-primary' : 'border-foreground/50'
                      }`}
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Expected Timeline */}
          <div>
            <label htmlFor="contact-timeline" className={labelClasses}>
              Expected timeline
            </label>
            <select
              id="contact-timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={inputClasses}
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Message */}
          <div>
            <label htmlFor="contact-message" className={labelClasses}>
              Project details (optional)
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Briefly describe what you'd like to build..."
              className="w-full min-w-0 rounded-2xl border border-foreground/40 bg-card px-4 sm:px-5 py-3 text-base sm:text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="submit"
              className="w-full sm:w-auto min-h-[44px] shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary-hover hover:shadow-lg dark:bg-foreground dark:text-background dark:hover:bg-foreground/90"
            >
              {settings.whatsapp_number.trim() ? (
                <MessageCircle className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {settings.whatsapp_number.trim() ? 'Send via WhatsApp' : 'Send inquiry'}
            </button>

            <button
              type="button"
              onClick={handleEmailFallback}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
              Send via Email
            </button>
          </div>

          {submitted && (
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Inquiry prepared! You can also reach out directly at{' '}
              <a href={`mailto:${settings.email}`} className="underline">
                {settings.email}
              </a>
              .
            </p>
          )}

          {!settings.whatsapp_number.trim() && (
            <p className="text-xs text-muted-foreground">
              Note: WhatsApp number is currently an editable placeholder in{' '}
              <span className="font-mono">/admin</span> settings — submissions open your email
              client to <span className="font-mono">{settings.email}</span> until configured.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
