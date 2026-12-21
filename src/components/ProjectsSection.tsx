import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './Icons';
import { TechIcon } from './TechIcons';

type FilterCategory = 'All' | ProjectItem['category'];

const FILTERS: FilterCategory[] = ['All', 'Enterprise', 'Full-Stack', 'Frontend'];

function ProjectLinks({ project }: { project: ProjectItem }) {
  if (!project.liveUrl && !project.repoUrl) return null;

  return (
    <div className="flex items-center gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 transition-colors hover:text-brand-300"
        >
          <span>Live site</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>Source</span>
        </a>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const featuredWithImage = filteredProjects.filter((p) => Boolean(p.previewImage));
  const standardProjects = filteredProjects.filter((p) => !p.previewImage);

  return (
    <section id="projects" className="relative px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
            Projects
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#0a0a10] p-1"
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
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 space-y-5">
          {/* Projects with real screenshots: editorial split showcase */}
          {featuredWithImage.map((project) => (
            <article
              key={project.id}
              className="group grid overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090f]/85 transition-colors hover:border-white/20 md:grid-cols-12"
            >
              <a
                href={project.liveUrl ?? project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/10] overflow-hidden bg-zinc-950 md:col-span-7 md:aspect-auto"
              >
                <img
                  src={project.previewImage}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-col justify-between p-6 md:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-500">
                    <span>{project.context}</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t.label}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                      >
                        <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                        <span>{t.label}</span>
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-white/[0.07] pt-3.5">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Clean typographic 2-column grid (no fake skeleton graphics) */}
          {standardProjects.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {standardProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#09090f]/80 p-6 transition-colors hover:border-white/20"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-500">
                      <span>{project.context}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-2 text-[17px] font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t.label}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
                        >
                          <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                          <span>{t.label}</span>
                        </span>
                      ))}
                    </div>

                    <ProjectLinks project={project} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
