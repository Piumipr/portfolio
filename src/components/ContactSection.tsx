import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS, type SocialLink } from '../data/portfolio';
import { GitHubIcon, HackerRankIcon, LinkedInIcon, MediumIcon } from './Icons';

function renderProfileIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <GitHubIcon className="h-[18px] w-[18px]" />;
    case 'linkedin':
      return <LinkedInIcon className="h-[18px] w-[18px]" />;
    case 'medium':
      return <MediumIcon className="h-[18px] w-[18px]" />;
    case 'hackerrank':
      return <HackerRankIcon className="h-[18px] w-[18px]" />;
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

  const fullEmail = `${PROFILE.contactEmailUser}@${PROFILE.contactEmailDomain}`;
  const maskedEmail = `${PROFILE.contactEmailUser.slice(0, 5)}•••@${PROFILE.contactEmailDomain}`;

  function validate(values: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    const cleanName = values.name.trim();
    const cleanEmail = values.email.trim();
    const cleanMessage = values.message.trim();

    if (cleanName.length < 2) {
      nextErrors.name = 'Enter your name.';
    } else if (cleanName.length > 80) {
      nextErrors.name = 'Name must be 80 characters or fewer.';
    }

    if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 120) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (cleanMessage.length < 10) {
      nextErrors.message = 'Write at least 10 characters.';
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

    const subject = encodeURIComponent(`Message from ${safeName}`);
    const body = encodeURIComponent(
      `Hi Piumi,\n\n${safeMessage}\n\n— ${safeName} (${safeEmail})`
    );

    window.location.href = `mailto:${fullEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(fullEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${fullEmail}`;
    }
  }

  return (
    <section id="contact" className="relative px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
          Contact
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left: Direct Info */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090f]/80 p-6 lg:col-span-5">
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-zinc-400">
                Have a project in mind or want to connect? Send a message or reach out
                directly.
              </p>

              <div className="space-y-3.5 pt-1 text-sm">
                <div className="flex items-center gap-3 text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-zinc-500" />
                  <span>{PROFILE.location}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3 text-zinc-300">
                    <Mail className="h-4 w-4 shrink-0 text-zinc-500" />
                    <span className="truncate font-mono text-[13px]">
                      {copied ? 'Copied to clipboard' : maskedEmail}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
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

            <div className="mt-8 border-t border-white/[0.07] pt-5">
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
                  >
                    {renderProfileIcon(social.id)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clean Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-white/[0.08] bg-[#09090f]/80 p-6 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-400"
                  >
                    Name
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
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#050508]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-brand-400/60 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-400"
                  >
                    Email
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
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#050508]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-brand-400/60 focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={1200}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Write your message..."
                  className="mt-1.5 w-full resize-none rounded-lg border border-white/10 bg-[#050508]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-brand-400/60 focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitted && (
                <p
                  role="status"
                  className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300"
                >
                  Opened your mail app with the message pre-filled.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
