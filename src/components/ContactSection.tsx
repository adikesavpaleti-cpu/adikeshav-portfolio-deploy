import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
} from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject line.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message before continuing.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (validatedDraft) {
      setValidatedDraft(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedDraft(null);
      return;
    }

    setErrors({});
    setValidatedDraft({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraftMessage = async () => {
    if (!validatedDraft) {
      return;
    }
    const formatted = `To: ${CONTACT.email}\nSubject: ${validatedDraft.subject}\nFrom: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const buildMailtoHref = (draft: FormValues) => {
    const body = `Hi Adikeshav,\n\n${draft.message}\n\n— ${draft.name}\n${draft.email}`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      draft.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Verified Contact Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="06."
              title="Contact"
              description="Reach out directly via email or connect on GitHub and LinkedIn."
            />

            <ul className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <li className="py-5">
                <p className="text-xs text-zinc-500">Email</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-mono text-sm text-zinc-100 underline decoration-white/20 underline-offset-4 transition-colors duration-150 hover:text-[#F2B705] hover:decoration-[#F2B705]"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/15 bg-[#101014] px-3 py-1.5 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:text-white"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </li>

              <li className="py-5">
                <p className="text-xs text-zinc-500">GitHub</p>
                <a
                  href={CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm text-zinc-100 transition-colors duration-150 hover:text-[#F2B705]"
                >
                  <span>{CONTACT.githubHandle}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>

              <li className="py-5">
                <p className="text-xs text-zinc-500">LinkedIn</p>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm text-zinc-100 break-all transition-colors duration-150 hover:text-[#F2B705]"
                >
                  <span>{CONTACT.linkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Validated Contact Form (Honest Backend Behavior) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-5">
                <h3 className="font-display text-xl font-semibold text-zinc-100">
                  Compose a Message
                </h3>
                <p className="text-xs text-zinc-400">
                  Client-side validation · No backend mail server configured
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => handleFieldChange('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Enter your name"
                      className={`mt-2 block w-full rounded-lg border bg-[#070709] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#F2B705]'
                      }`}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => handleFieldChange('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={`mt-2 block w-full rounded-lg border bg-[#070709] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#F2B705]'
                      }`}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-zinc-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(event) => handleFieldChange('subject', event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Project inquiry or collaboration"
                    className={`mt-2 block w-full rounded-lg border bg-[#070709] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                      errors.subject
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#F2B705]'
                    }`}
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-zinc-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => handleFieldChange('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Write your message..."
                    className={`mt-2 block w-full resize-y rounded-lg border bg-[#070709] px-3.5 py-2.5 text-sm leading-relaxed text-zinc-100 placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#F2B705]'
                    }`}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#F2B705] px-6 py-2.5 text-sm font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD043]"
                  >
                    Validate &amp; Prepare Email
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setErrors({});
                      setValidatedDraft(null);
                    }}
                    className="inline-flex min-h-11 items-center justify-center px-3 py-2 text-sm text-zinc-400 transition-colors duration-150 hover:text-zinc-100"
                  >
                    Clear Form
                  </button>
                </div>
              </form>

              {/* Honest post-validation action notice (does NOT pretend to send) */}
              {validatedDraft ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#F2B705]/35 bg-[#070709] p-5"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B705]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-semibold text-zinc-100">
                        Form validated — message not sent automatically
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                        This static portfolio does not have a backend email service configured yet. To deliver your message directly to{' '}
                        <span className="font-mono text-zinc-200">{CONTACT.email}</span>, open it in your email app or copy the formatted text below.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref(validatedDraft)}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#070709] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD043]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDraftMessage}
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-[#101014] px-4 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Formatted Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
