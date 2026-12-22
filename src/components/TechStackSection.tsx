import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TechIcon } from './TechIcons';

export function TechStackSection() {
  return (
    <section
      id="skills"
      className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
              Skills &amp; Technologies
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Core languages, frameworks, and tools across my day-to-day workflow.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-7 divide-y divide-white/[0.07] rounded-xl border border-white/[0.09] bg-[#0d0e16]/95 px-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] sm:px-7">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="grid gap-4 py-5 md:grid-cols-12 md:items-center"
              >
                <h3 className="text-[13px] font-semibold text-zinc-300 md:col-span-3">
                  {group.category}
                </h3>

                <div className="flex flex-wrap gap-2 md:col-span-9">
                  {group.items.map((skill) => (
                    <div
                      key={skill.label}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#131420] px-3 py-1.5 text-[13px] font-medium text-zinc-100 transition-colors hover:border-white/20 hover:bg-[#191b2b]"
                    >
                      <TechIcon name={skill.icon} className="h-4 w-4 shrink-0" />
                      <span>{skill.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
