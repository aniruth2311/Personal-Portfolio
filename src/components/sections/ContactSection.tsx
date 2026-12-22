import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../../data/portfolioData';
import {
  buildDirectContactMailto,
  createProjectInquiryPrefill,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../../utils/portfolioLogic';
import {
  CINEMATIC_EASE,
  MagneticWrapper,
  ScrambleText,
  SectionRevealHeading,
} from '../motion/MotionPrimitives';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export interface ProjectInquirySelection {
  title: string;
  nonce: number;
}

interface ContactSectionProps {
  selectedProjectInquiry?: ProjectInquirySelection | null;
  onClearProjectInquiry?: () => void;
}

export function ContactSection({
  selectedProjectInquiry = null,
  onClearProjectInquiry,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!selectedProjectInquiry) return;
    const prefill = createProjectInquiryPrefill(selectedProjectInquiry.title);
    setValues((prev) => ({
      ...prev,
      subject: prefill.subject,
      message: prefill.message,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.subject;
      delete next.message;
      return next;
    });
    setPreparedMailto(null);
  }, [selectedProjectInquiry]);

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (hasValidationErrors(validationErrors)) {
      setPreparedMailto(null);
      return;
    }

    const mailtoHref = buildDirectContactMailto(PORTFOLIO_PROFILE.email, values);
    setPreparedMailto(mailtoHref);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#06080D]/18 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <SectionRevealHeading
            number="08."
            title="Contact"
            id="contact-heading"
            subtitle="Available for project walkthroughs, private repository demo requests, and full-stack engineering discussions."
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct Contact Details Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
            className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                <ScrambleText text={PORTFOLIO_PROFILE.name} as="span" duration={0.28} />
              </h3>
              <p className="mt-1 text-sm text-[#93C5FD]">
                <ScrambleText text={PORTFOLIO_PROFILE.role} as="span" duration={0.3} />
              </p>

              <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <ScrambleText text="Email" as="p" className="text-xs text-slate-400" duration={0.26} />
                    <a
                      href={`mailto:${PORTFOLIO_PROFILE.email}`}
                      className="font-medium text-white transition-colors hover:text-[#93C5FD]"
                    >
                      {PORTFOLIO_PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <ScrambleText text="Location" as="p" className="text-xs text-slate-400" duration={0.26} />
                    <ScrambleText
                      text={PORTFOLIO_PROFILE.location}
                      as="p"
                      className="font-medium text-slate-200"
                      duration={0.3}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticWrapper strength={0.15}>
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Me Directly</span>
                  </a>
                </MagneticWrapper>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111722] px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
                >
                  <span>{copiedEmail ? 'Email Copied' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            {/* External Profiles */}
            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <ScrambleText
                text="Professional Profiles"
                as="p"
                className="mb-3 text-xs font-medium text-slate-400"
                duration={0.28}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#090D14] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>GitHub (@aniruth2311)</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>

                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#090D14] px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    <span>LinkedIn (A. Aniruth)</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.04 }}
            transition={{ duration: 0.5, delay: 0.08, ease: CINEMATIC_EASE }}
            className="rounded-2xl border border-slate-800/90 bg-[#0D121B]/90 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6">
              <h3 className="font-display text-xl font-bold text-white">
                <ScrambleText text="Send a Message" as="span" duration={0.28} />
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                <ScrambleText
                  text={`This static portfolio validates your inquiry locally and composes a direct email draft addressed to ${PORTFOLIO_PROFILE.email}—no background server stores or forwards your form submission.`}
                  as="span"
                  duration={0.38}
                />
              </p>
            </div>

            {selectedProjectInquiry && (
              <div
                data-testid="selected-project-inquiry-banner"
                className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#3B82F6]/45 bg-[#2563EB]/12 px-3.5 py-2.5 text-xs text-slate-200"
              >
                <span>
                  Project inquiry selected:{' '}
                  <strong className="font-semibold text-[#93C5FD]">
                    {selectedProjectInquiry.title}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearProjectInquiry?.();
                    setValues((prev) => ({ ...prev, subject: '', message: '' }));
                  }}
                  className="font-medium text-slate-300 underline-offset-2 hover:text-white hover:underline"
                >
                  Clear selection
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-800 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-slate-800 focus:border-[#3B82F6]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project inquiry, demo request, or opportunity"
                  className={`w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-slate-800 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your inquiry or which project demo you would like to see..."
                  className={`w-full rounded-lg border bg-[#090D14] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-slate-800 focus:border-[#3B82F6]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticWrapper strength={0.14}>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Email Draft</span>
                  </button>
                </MagneticWrapper>

                <span className="text-xs text-slate-400">
                  Direct destination:{' '}
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="text-[#93C5FD] hover:underline"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </span>
              </div>
            </form>

            {preparedMailto && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#2563EB]/45 bg-[#090D14] p-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <div className="space-y-3 text-sm">
                    <p className="font-semibold text-white">
                      Your message is validated and ready to send via email.
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      Because this portfolio is frontend-only with no backend submission service
                      configured, messages are not transmitted automatically from this browser form.
                      Use the button below to launch your email client with your message pre-filled.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={preparedMailto}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email Draft in Mail App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setValues(INITIAL_VALUES);
                          setPreparedMailto(null);
                        }}
                        className="text-xs font-medium text-slate-400 hover:text-white"
                      >
                        Clear Form
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
