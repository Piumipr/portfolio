import { useState, type FormEvent } from 'react';
import { Check, Copy, Eye, EyeOff, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
import { GitHubIcon, HackerRankIcon, LinkedInIcon, MediumIcon } from './Icons';

function renderProfileIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon className="h-5 w-5" />;
    case 'linkedin':
      return <LinkedInIcon className="h-5 w-5" />;
    case 'medium':
      return <MediumIcon className="h-5 w-5" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-5 w-5" />;
  }
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLength);
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [emailRevealed, setEmailRevealed] = useState(false);

  const fullEmail = `${PROFILE.contactEmailUser}@${PROFILE.contactEmailDomain}`;
  const maskedEmail = `${PROFILE.contactEmailUser.slice(0, 5)}••••••@${PROFILE.contactEmailDomain}`;

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    const cleanName = values.name.trim();
    const cleanEmail = values.email.trim();
    const cleanMessage = values.message.trim();

    if (cleanName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    } else if (cleanName.length > 80) {
      nextErrors.name = 'Name must be 80 characters or fewer.';
    }

    if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 120) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (cleanMessage.length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    } else if (cleanMessage.length > 1200) {
      nextErrors.message = 'Message must be 1,200 characters or fewer.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const safeName = sanitizeSingleLine(form.name, 80);
    const safeEmail = sanitizeSingleLine(form.email, 120);
    const safeMessage = form.message.trim().slice(0, 1200);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${safeName}`);
    const body = encodeURIComponent(
      `Hi Piumi,\n\n${safeMessage}\n\nBest regards,\n${safeName}\n${safeEmail}`
    );

    // Trigger user's default mail client cleanly without transmitting to any unauthenticated server
    window.location.href = `mailto:${fullEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(fullEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: reveal email so the user can copy it manually
      setEmailRevealed(true);
    }
  }

  return (
    <section id="contact" className="relative px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
            Get In Touch
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Let&apos;s Build Something <span className="text-brand-gradient">Great</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Info & Direct Connect Card */}
          <div className="glass-card flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>{PROFILE.availability}</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-600 dark:text-brand-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-zinc-950 dark:text-white">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/10 text-brand-600 dark:text-brand-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Direct Email
                    </p>
                    <p className="mt-0.5 truncate font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {emailRevealed ? fullEmail : maskedEmail}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setEmailRevealed((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-brand-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-brand-400/50"
                      >
                        {emailRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Mask</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Reveal</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-brand-400 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-brand-400/50"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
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
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-zinc-200/80 pt-5 dark:border-white/[0.08]">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Profiles
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} · ${social.handle}`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200/90 bg-zinc-50 text-zinc-700 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-500/10 hover:text-brand-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-brand-400/50 dark:hover:bg-brand-500/15 dark:hover:text-brand-300"
                  >
                    {renderProfileIcon(social.id)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Validated Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-card p-6 sm:p-7 lg:col-span-7"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Jane Doe"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500"
                />
                {errors.email && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-500">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={1200}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me about your team, role, or project..."
                  className="mt-2 w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/[0.03] dark:text-white dark:placeholder:text-zinc-500"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                >
                  Your email client has been opened with your message pre-filled. You can
                  also copy my email address directly on the left.
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition-all hover:-translate-y-0.5 hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-400/50 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
