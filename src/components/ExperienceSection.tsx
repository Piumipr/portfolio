import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcons';

export function ExperienceSection() {
  const currentRole = EXPERIENCES[0];

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Experience &amp; Education
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Current engineering role and academic foundation.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 space-y-4">
          {/* Row 1: Present Experience */}
          {currentRole && (
            <Reveal delayMs={60}>
              <SpotlightCard>
                <div className="relative p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-6 left-0 top-6 w-[2px] rounded-full bg-brand-400"
                  />

                  <div className="grid gap-5 md:grid-cols-12 md:items-start">
                    <div className="flex flex-col gap-2 md:col-span-4 md:pr-6">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        <Briefcase className="h-3.5 w-3.5 text-brand-400" />
                        <span>Experience</span>
                      </div>

                      <span className="inline-flex w-fit items-center rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200">
                        {currentRole.period}
                      </span>

                      <p className="pt-0.5 text-sm font-medium text-brand-300">
                        {currentRole.company}
                      </p>
                    </div>

                    <div className="md:col-span-8 md:border-l md:border-white/[0.07] md:pl-7">
                      <h3 className="text-[19px] font-bold tracking-tight text-white">
                        {currentRole.role}
                      </h3>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-300">
                        {currentRole.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400/80"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                        {currentRole.tech.map((t) => (
                          <span
                            key={t.label}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#131420] px-2.5 py-1 text-xs font-medium text-zinc-200"
                          >
                            <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                            <span>{t.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          )}

          {/* Row 2: Education */}
          <Reveal delayMs={110}>
            <SpotlightCard>
              <div className="relative p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 left-0 top-6 w-[2px] rounded-full bg-sky-400/90"
                />

                <div className="grid gap-5 md:grid-cols-12 md:items-center">
                  <div className="flex flex-col gap-2 md:col-span-4 md:pr-6">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
                      <span>Education</span>
                    </div>

                    <span className="inline-flex w-fit items-center rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-200">
                      {PROFILE.education.period}
                    </span>
                  </div>

                  <div className="md:col-span-8 md:border-l md:border-white/[0.07] md:pl-7">
                    <h3 className="text-[19px] font-bold tracking-tight text-white">
                      {PROFILE.education.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-brand-300">
                      {PROFILE.education.institution}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
