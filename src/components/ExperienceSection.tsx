import { EXPERIENCES, PROFILE } from '../data/portfolio';
import { TechIcon } from './TechIcons';

export function ExperienceSection() {
  const currentRole = EXPERIENCES[0];

  return (
    <section id="experience" className="relative px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
          Experience &amp; Education
        </h2>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          {/* Present Role */}
          {currentRole && (
            <article className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090f]/80 p-6 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-[17px] font-semibold text-white">
                      {currentRole.role}
                    </h3>
                    <p className="mt-0.5 text-sm text-brand-300">
                      {currentRole.company}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {currentRole.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                  {currentRole.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 pt-2">
                {currentRole.tech.map((t) => (
                  <span
                    key={t.label}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                  >
                    <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.label}</span>
                  </span>
                ))}
              </div>
            </article>
          )}

          {/* Education */}
          <article className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090f]/80 p-6 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-zinc-500">Education</p>
              <h3 className="mt-2 text-[17px] font-semibold text-white">
                {PROFILE.education.degree}
              </h3>
              <p className="mt-1 text-sm text-brand-300">
                {PROFILE.education.institution}
              </p>
            </div>

            <p className="mt-6 font-mono text-xs text-zinc-400">
              {PROFILE.education.period}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
