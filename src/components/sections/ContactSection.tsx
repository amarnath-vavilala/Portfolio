import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../../data/portfolioConfig';
import { isValidEmail, isValidHttpUrl } from '../../utils/configHelpers';
import { SectionWrapper } from '../ui/SectionWrapper';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactSection() {
  const { profile, contact } = PORTFOLIO_CONFIG;
  const hasEndpoint = isValidHttpUrl(contact.formEndpoint);
  const hasEmail = isValidEmail(profile.email);
  const hasGithub = isValidHttpUrl(profile.githubUrl);
  const hasLinkedin = isValidHttpUrl(profile.linkedinUrl);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!isValidEmail(data.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!hasEndpoint) {
      setStatus('error');
      setStatusMessage(
        'Contact form endpoint is not configured yet. Set contact.formEndpoint in src/data/portfolioConfig.ts to enable live submissions.',
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent.');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        (err as Error).message || 'Failed to send message. Please try again later.',
      );
    }
  };

  return (
    <SectionWrapper
      id="contact"
      eyebrow="Get In Touch"
      title={contact.heading}
      subtitle={contact.description}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <h3 className="font-display text-lg font-semibold text-white">
              Direct Channels
            </h3>

            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">Professional Email</p>
                  {hasEmail ? (
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300 truncate block"
                    >
                      {profile.email}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500">
                      Configure profile.email in portfolioConfig.ts
                    </span>
                  )}
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-400/25 flex items-center justify-center text-purple-300 shrink-0">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">LinkedIn</p>
                  {hasLinkedin ? (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300 truncate block"
                    >
                      Connect on LinkedIn
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500">
                      Configure profile.linkedinUrl in portfolioConfig.ts
                    </span>
                  )}
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/75 border border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-slate-400">GitHub</p>
                  {hasGithub ? (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300 truncate block"
                    >
                      View Repositories
                    </a>
                  ) : (
                    <span className="text-sm text-slate-500">
                      Configure profile.githubUrl in portfolioConfig.ts
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
          >
            {!hasEndpoint && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/25 text-xs text-amber-200">
                <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Form backend not yet configured. Validation works live; set{' '}
                  <code className="font-mono text-amber-100">contact.formEndpoint</code> in{' '}
                  <code className="font-mono text-amber-100">src/data/portfolioConfig.ts</code> to enable real email delivery.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/75 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/75 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300 mb-2">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, subject: e.target.value }));
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Project collaboration, internship, or inquiry"
                aria-invalid={Boolean(errors.subject)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/75 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60"
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => {
                  setValues((prev) => ({ ...prev, message: e.target.value }));
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Share a bit about what you'd like to build or discuss..."
                aria-invalid={Boolean(errors.message)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/75 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60 resize-y"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
              )}
            </div>

            {status === 'success' && (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-sm text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && statusMessage && (
              <div className="flex items-start gap-2 p-3.5 rounded-xl bg-red-500/10 border border-red-400/30 text-sm text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-60 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
