import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, ArrowUpRight, Copy } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import { validateContactForm } from '../../utils/formValidator.js';
import SectionContainer from '../ui/SectionContainer.jsx';
import Button from '../ui/Button.jsx';
import Footer from '../layout/Footer.jsx';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

/**
 * Section 09 — Validated Contact Form (EmailJS), Direct Metadata & Editorial Footer.
 *
 * @param {{ onShowToast: (msg: string) => void }} props
 */
export default function ContactSection({ onShowToast }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onShowToast(`Copied ${PROFILE.email}`);
    } catch {
      onShowToast('Unable to copy email');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setStatus({ type: 'error', message: result.error });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'Email service is not configured. Check your VITE_EMAILJS_* env variables.'
      });
      return;
    }

    setIsSending(true);
    setStatus({ type: 'idle', message: '' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim()
        },
        { publicKey }
      );

      setStatus({
        type: 'success',
        message: `Thanks ${values.name.trim()}! Your message has been sent to ${PROFILE.email}.`
      });
      onShowToast('Email sent successfully!');
      setValues(INITIAL_FORM);
    } catch {
      setStatus({
        type: 'error',
        message: `Failed to send right now. Please email ${PROFILE.email} directly.`
      });
      onShowToast('Could not send email — please try again');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SectionContainer id="contact" chapter="09" className="pb-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            09 · GET IN TOUCH
          </span>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.03em]">
            Let&apos;s build something{' '}
            <span className="font-serif font-normal italic text-accent">reliable</span>.
          </h2>
          <p className="mt-3.5 mb-7 text-sm leading-relaxed text-ink-muted">
            Open to Software Engineering internships, full-stack MERN roles, and Java backend opportunities.
          </p>

          <div className="grid gap-4">
            <div className="grid gap-1 border-b border-border pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Location
              </span>
              <span className="text-sm">{PROFILE.location}</span>
            </div>

            <div className="grid gap-1 border-b border-border pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Email
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm transition-colors hover:text-accent"
                >
                  {PROFILE.email}
                </a>
                <Button size="xs" variant="outline" onClick={handleCopyEmail}>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  <span>Copy</span>
                </Button>
              </div>
            </div>

            <div className="grid gap-1 border-b border-border pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Phone
              </span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="text-sm transition-colors hover:text-accent"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="grid gap-1 border-b border-border pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Portfolio
              </span>
              <a
                href={PROFILE.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm transition-colors hover:text-accent"
              >
                <span>{PROFILE.portfolioUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-4 rounded-[20px] border border-border-strong bg-surface p-6"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="font-mono text-[11px] uppercase text-ink-muted">Name</span>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="Recruiter / Engineer Name"
                required
                className="rounded-xl border border-border bg-[#0D0D10] px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
              />
            </label>
            <label className="grid gap-1.5">
              <span className="font-mono text-[11px] uppercase text-ink-muted">Email</span>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
                className="rounded-xl border border-border bg-[#0D0D10] px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
              />
            </label>
          </div>

          <label className="grid gap-1.5">
            <span className="font-mono text-[11px] uppercase text-ink-muted">Subject / Role</span>
            <input
              type="text"
              name="subject"
              value={values.subject}
              onChange={handleChange}
              placeholder="SWE Intern / Java + MERN Role"
              required
              className="rounded-xl border border-border bg-[#0D0D10] px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>

          <label className="grid gap-1.5">
            <span className="font-mono text-[11px] uppercase text-ink-muted">Message</span>
            <textarea
              name="message"
              rows={4}
              value={values.message}
              onChange={handleChange}
              placeholder="Tell me about the role, team, or project..."
              required
              className="rounded-xl border border-border bg-[#0D0D10] px-3 py-2.5 text-sm outline-none transition-colors focus:border-accent"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 hover:bg-[#FF7E47] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              {!isSending && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </button>

            {status.message && (
              <span
                role="status"
                className={`font-mono text-xs ${
                  status.type === 'error' ? 'text-accent-red' : 'text-accent-green'
                }`}
              >
                {status.message}
              </span>
            )}
          </div>
        </form>
      </div>

      <Footer />
    </SectionContainer>
  );
}
