import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { MotionReveal, SectionHeader } from './MotionReveal';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export function Contact() {
  const { contact, personal } = portfolioConfig;
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState('idle');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitState !== 'idle') {
      setSubmitState('idle');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!contact.formEndpoint) {
      setSubmitState('fallback');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      if (response.ok) {
        setSubmitState('sent');
        setForm(initialForm);
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl border-t border-[var(--border)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <SectionHeader
        label={contact.label}
        heading={contact.heading}
        subtitle={contact.description}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Direct Contact Channels */}
        <MotionReveal className="space-y-4 lg:col-span-5">
          <div className="cyber-clip border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-colors hover:border-[var(--border-accent)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="cyber-clip-sm mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-[var(--accent-secondary)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block break-all text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="cyber-clip-sm inline-flex h-8 shrink-0 items-center gap-1 border border-[var(--border)] bg-[var(--bg)] px-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-clip flex items-center gap-3 border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--border-accent)] hover:shadow-[0_0_20px_-8px_var(--accent-glow)]"
          >
            <div className="cyber-clip-sm flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)]">
              <Linkedin className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-[var(--accent-secondary)]">
                LinkedIn
              </p>
              <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                Connect on LinkedIn
              </p>
            </div>
          </a>

          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-clip flex items-center gap-3 border border-[var(--border)] bg-[var(--card-bg)] p-5 transition-all hover:border-[var(--border-accent)] hover:shadow-[0_0_20px_-8px_var(--accent-glow)]"
          >
            <div className="cyber-clip-sm flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-accent)] bg-[var(--bg)] text-[var(--accent)]">
              <Github className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wider uppercase text-[var(--accent-secondary)]">
                GitHub
              </p>
              <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                Explore repositories on GitHub
              </p>
            </div>
          </a>

          <div className="flex items-center gap-2.5 px-1 pt-2 font-mono text-xs text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>
              {personal.location} // {personal.college}
            </span>
          </div>
        </MotionReveal>

        {/* Contact Form */}
        <MotionReveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="cyber-clip holo-panel border border-[var(--border-accent)] bg-[var(--card-bg)] p-6 sm:p-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-[11px] tracking-widest uppercase">
              <span className="text-[var(--accent)]">
                // TRANSMISSION_CONSOLE
              </span>
              <span className="text-[var(--text-secondary)]">READY</span>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className="mt-2 block w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.name && (
                  <p
                    id="name-error"
                    className="mt-1.5 font-mono text-xs text-[var(--accent-secondary)]"
                  >
                    ! {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="mt-2 block w-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-1.5 font-mono text-xs text-[var(--accent-secondary)]"
                  >
                    ! {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about an internship, project, or collaboration..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'message-error' : undefined
                  }
                  className="mt-2 block w-full resize-y border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-1.5 font-mono text-xs text-[var(--accent-secondary)]"
                  >
                    ! {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="cyber-clip cyber-glow inline-flex min-h-11 items-center gap-2 bg-[var(--accent)] px-6 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase text-white transition-all hover:brightness-110 disabled:opacity-60 dark:text-[#05060A]"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitState === 'submitting'
                    ? 'Transmitting...'
                    : 'Send Message'}
                </span>
              </button>
            </div>

            {/* Honest fallback notice when no backend email service is configured */}
            {submitState === 'fallback' && (
              <div
                role="status"
                className="mt-5 border border-[var(--border-accent)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                <div className="flex items-start gap-2.5">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <p className="font-mono font-semibold text-[var(--text-primary)]">
                      No email backend is connected yet
                    </p>
                    <p className="mt-1">
                      Your message is validated, but this static site does not
                      have a server endpoint configured. Send it directly via
                      your email client:
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 font-mono">
                      <a
                        href={buildMailtoHref()}
                        className="cyber-clip-sm inline-flex items-center gap-1.5 bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white dark:text-[#05060A]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="cyber-clip-sm inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {submitState === 'sent' && (
              <div
                role="status"
                className="mt-5 border border-[var(--border-accent)] bg-[var(--accent-soft)] p-4 font-mono text-xs text-[var(--accent)]"
              >
                Thank you for reaching out. Your message has been sent.
              </div>
            )}

            {submitState === 'error' && (
              <div
                role="alert"
                className="mt-5 border border-[var(--accent-secondary)]/50 bg-[var(--accent-secondary)]/10 p-4 font-mono text-xs text-[var(--text-primary)]"
              >
                Unable to reach the configured form endpoint. Please use{' '}
                <a
                  href={buildMailtoHref()}
                  className="font-semibold underline text-[var(--accent)]"
                >
                  mailto:{contact.email}
                </a>{' '}
                instead.
              </div>
            )}
          </form>
        </MotionReveal>
      </div>
    </section>
  );
}
