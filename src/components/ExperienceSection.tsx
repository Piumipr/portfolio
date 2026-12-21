import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { TechIcon } from './TechIcons';

export function ExperienceSection() {
  const currentRole = EXPERIENCES[0];

  return (
    <section id="experience" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
            Journey
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            Experience &amp; <span className="text-brand-gradient">Education</span>
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Present Experience Card */}
          {currentRole && (
            <article className="glass-card glass-card-hover flex flex-col justify-between p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                    <Briefcase className="h-4 w-4" />
                    <span>Experience</span>
                  </div>
                  <span className="rounded-md border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                    {currentRole.period}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                  {currentRole.role}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-brand-600 dark:text-brand-300">
                  {currentRole.company}
                </p>

                <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {currentRole.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {currentRole.tech.map((t) => (
                  <span
                    key={t.label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.label}</span>
                  </span>
                ))}
              </div>
            </article>
          )}

          {/* Education Card */}
          <article className="glass-card glass-card-hover flex flex-col justify-between p-6 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-300">
                {PROFILE.education.institution}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-200/70 pt-4 dark:border-white/[0.07]">
              <span className="inline-block rounded-md border border-zinc-200 bg-zinc-100/80 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                {PROFILE.education.period}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
