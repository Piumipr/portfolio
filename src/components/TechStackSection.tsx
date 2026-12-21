import { SKILL_GROUPS } from '../data/portfolio';
import { TechIcon } from './TechIcons';

export function TechStackSection() {
  return (
    <section id="skills" className="relative px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
          Stack &amp; Tools
        </h2>

        <div className="mt-8 divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 py-6 md:grid-cols-12 md:items-start"
            >
              <h3 className="text-sm font-medium text-zinc-400 md:col-span-3 md:pt-1.5">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2 md:col-span-9">
                {group.items.map((skill) => (
                  <div
                    key={skill.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0b0b11]/85 px-3 py-1.5 text-[13px] font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-[#12121b]"
                  >
                    <TechIcon name={skill.icon} className="h-4 w-4 shrink-0" />
                    <span>{skill.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
