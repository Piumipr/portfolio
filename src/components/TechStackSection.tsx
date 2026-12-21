import { SKILL_GROUPS } from '../data/portfolio';
import { TechIcon } from './TechIcons';

export function TechStackSection() {
  return (
    <section id="skills" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
            Tech Stack
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Technologies &amp; <span className="text-brand-gradient">Tools I Use</span>
          </h2>
        </div>

        <div className="space-y-6">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="glass-card p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-200">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  {group.items.length} tools
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.items.map((skill) => (
                  <div
                    key={skill.label}
                    className="group flex items-center gap-2.5 rounded-xl border border-zinc-200/90 bg-zinc-50/90 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:bg-white dark:border-white/[0.07] dark:bg-white/[0.03] dark:hover:border-brand-400/40 dark:hover:bg-brand-500/10"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-zinc-200/70 transition-transform duration-200 group-hover:scale-110 dark:bg-[#0e0e18] dark:ring-white/10">
                      <TechIcon name={skill.icon} className="h-4 w-4" />
                    </span>
                    <span className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {skill.label}
                    </span>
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
