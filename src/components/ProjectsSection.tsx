import { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { TechIcon } from './TechIcons';

type FilterCategory = 'All' | ProjectItem['category'];

const FILTERS: FilterCategory[] = ['All', 'Enterprise', 'Full-Stack', 'Frontend'];

const ACCENT_MAP: Record<
  ProjectItem['accent'],
  { gradient: string; dot: string; bar: string }
> = {
  violet: {
    gradient: 'from-violet-600/25 via-brand-500/15 to-transparent',
    dot: 'bg-violet-400',
    bar: 'bg-violet-400/70',
  },
  cyan: {
    gradient: 'from-cyan-500/25 via-sky-500/15 to-transparent',
    dot: 'bg-cyan-400',
    bar: 'bg-cyan-400/70',
  },
  indigo: {
    gradient: 'from-indigo-500/25 via-purple-500/15 to-transparent',
    dot: 'bg-indigo-400',
    bar: 'bg-indigo-400/70',
  },
  emerald: {
    gradient: 'from-emerald-500/25 via-teal-500/15 to-transparent',
    dot: 'bg-emerald-400',
    bar: 'bg-emerald-400/70',
  },
  amber: {
    gradient: 'from-amber-500/25 via-orange-500/15 to-transparent',
    dot: 'bg-amber-400',
    bar: 'bg-amber-400/70',
  },
  rose: {
    gradient: 'from-rose-500/25 via-pink-500/15 to-transparent',
    dot: 'bg-rose-400',
    bar: 'bg-rose-400/70',
  },
};

function ProjectPreviewHeader({ project }: { project: ProjectItem }) {
  const accent = ACCENT_MAP[project.accent];

  if (project.previewImage) {
    const content = (
      <div className="relative h-40 overflow-hidden border-b border-zinc-200/80 bg-zinc-900 dark:border-white/[0.07]">
        <img
          src={project.previewImage}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
        />
        <span className="absolute right-3 top-2.5 rounded-md border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-zinc-100 backdrop-blur-md">
          {project.category.toLowerCase()} · {project.year}
        </span>
      </div>
    );

    if (project.liveUrl) {
      return (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live preview of ${project.title}`}
          className="block"
        >
          {content}
        </a>
      );
    }

    return content;
  }

  return (
    <div
      className={`relative h-40 overflow-hidden border-b border-zinc-200/80 bg-gradient-to-br ${accent.gradient} p-3.5 dark:border-white/[0.07]`}
    >
      <div className="flex h-full flex-col rounded-xl border border-zinc-300/70 bg-white/85 p-3 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-[#090912]/90">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-white/20" />
            <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
          </div>
          <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
            {project.category.toLowerCase()} · {project.year}
          </span>
        </div>

        <div className="mt-2.5 grid flex-1 grid-cols-12 gap-2">
          <div className="col-span-4 flex flex-col justify-between rounded-md bg-zinc-100/90 p-2 dark:bg-white/[0.04]">
            <div className={`h-1.5 w-3/4 rounded-full ${accent.bar}`} />
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-zinc-300/70 dark:bg-white/10" />
              <div className="h-1 w-2/3 rounded-full bg-zinc-300/70 dark:bg-white/10" />
            </div>
          </div>
          <div className="col-span-8 flex flex-col justify-between rounded-md bg-zinc-100/90 p-2 dark:bg-white/[0.04]">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-1/2 rounded-full bg-zinc-300/80 dark:bg-white/15" />
              <div className={`h-2 w-6 rounded-full ${accent.bar}`} />
            </div>
            <div className="flex items-end gap-1.5 pt-1.5">
              <div className="h-3.5 flex-1 rounded-sm bg-zinc-300/70 dark:bg-white/10" />
              <div className="h-5 flex-1 rounded-sm bg-zinc-300/70 dark:bg-white/10" />
              <div className={`h-7 flex-1 rounded-sm ${accent.bar}`} />
              <div className="h-4 flex-1 rounded-sm bg-zinc-300/70 dark:bg-white/10" />
              <div className="h-6 flex-1 rounded-sm bg-zinc-300/70 dark:bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="relative px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              Featured <span className="text-brand-gradient">Projects</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-zinc-200/80 bg-white/75 p-1 backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.03]"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-500'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden"
            >
              <ProjectPreviewHeader project={project} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[11px] font-medium text-brand-600 dark:text-brand-300">
                      {project.context}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View source for ${project.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-zinc-300 dark:hover:border-brand-400/50 dark:hover:text-brand-300"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live preview of ${project.title}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-zinc-300 dark:hover:border-brand-400/50 dark:hover:text-brand-300"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary}
                </p>

                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t.label}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-1 text-[11px] font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-200"
                      >
                        <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                        <span>{t.label}</span>
                      </span>
                    ))}
                  </div>

                  {(project.liveUrl || project.repoUrl) && (
                    <div className="mt-3.5 flex items-center gap-2 border-t border-zinc-200/70 pt-3 dark:border-white/[0.07]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-brand-500/30 bg-brand-500/10 px-2.5 py-1 text-[11px] font-semibold text-brand-700 transition-colors hover:bg-brand-500/20 dark:text-brand-300"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-brand-400/50 dark:hover:text-brand-300"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
