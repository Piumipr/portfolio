import { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  GraduationCap,
  MapPinned,
  Truck,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './Icons';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';
import { TechIcon } from './TechIcons';

type FilterCategory = 'All' | ProjectItem['category'];

const FILTERS: FilterCategory[] = ['All', 'Enterprise', 'Full-Stack', 'Frontend'];

const COVER_STYLES: Record<
  string,
  { bg: string; iconBg: string; iconColor: string; label: string; scope: string }
> = {
  'enterprise-platforms': {
    bg: 'from-violet-600/25 via-[#141326] to-[#0d0e16]',
    iconBg: 'border-violet-400/25 bg-violet-500/15',
    iconColor: 'text-violet-300',
    label: 'Logistics & Courier Platform',
    scope: 'Enterprise · Production',
  },
  'sfa-dashboard': {
    bg: 'from-sky-500/20 via-[#101a28] to-[#0d0e16]',
    iconBg: 'border-sky-400/25 bg-sky-500/15',
    iconColor: 'text-sky-300',
    label: 'Business Intelligence Analytics',
    scope: 'Enterprise · Analytics',
  },
  'field-sales-system': {
    bg: 'from-emerald-500/20 via-[#0f1f1c] to-[#0d0e16]',
    iconBg: 'border-emerald-400/25 bg-emerald-500/15',
    iconColor: 'text-emerald-300',
    label: 'Web & Mobile Field Operations',
    scope: 'Academic · Team Lead',
  },
  'library-management': {
    bg: 'from-amber-500/20 via-[#201912] to-[#0d0e16]',
    iconBg: 'border-amber-400/25 bg-amber-500/15',
    iconColor: 'text-amber-300',
    label: 'Academic Catalog & RBAC',
    scope: 'Academic · Full-Stack',
  },
};

function renderProjectDomainIcon(id: string) {
  switch (id) {
    case 'enterprise-platforms':
      return <Truck className="h-6 w-6" />;
    case 'sfa-dashboard':
      return <BarChart3 className="h-6 w-6" />;
    case 'field-sales-system':
      return <MapPinned className="h-6 w-6" />;
    case 'library-management':
      return <BookOpen className="h-6 w-6" />;
    default:
      return <Briefcase className="h-6 w-6" />;
  }
}

function ProjectCover({ project }: { project: ProjectItem }) {
  if (project.previewImage) {
    return (
      <a
        href={project.liveUrl ?? project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#08090f]"
      >
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0e16]/75 via-transparent to-black/20"
        />
        <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
          {project.category}
        </span>
        {project.liveUrl && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-black/65 px-2 py-0.5 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Live</span>
          </span>
        )}
      </a>
    );
  }

  const style = COVER_STYLES[project.id] ?? COVER_STYLES['enterprise-platforms'];

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-white/[0.08] bg-gradient-to-br ${style.bg} px-5 text-center`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 [background-image:radial-gradient(rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:20px_20px]"
      />

      <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-black/45 px-2 py-0.5 text-[11px] font-medium text-zinc-200 backdrop-blur-sm">
        {project.category}
      </span>

      <span className="absolute right-3 top-3 rounded-md border border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[11px] text-zinc-300 backdrop-blur-sm">
        {project.year}
      </span>

      <div
        className={`relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border shadow-lg transition-transform duration-300 group-hover:scale-105 ${style.iconBg} ${style.iconColor}`}
      >
        {renderProjectDomainIcon(project.id)}
      </div>

      <p className="relative z-10 mt-2.5 text-xs font-medium tracking-wide text-zinc-300">
        {style.label}
      </p>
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
    <section
      id="projects"
      className="relative border-t border-white/[0.06] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                Projects
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400">
                Selected enterprise, full-stack, and frontend applications.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex flex-wrap gap-1 rounded-lg border border-white/[0.09] bg-[#0d0e16] p-1"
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
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Uniform 3-per-row responsive project grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const coverMeta = COVER_STYLES[project.id];
            const isAcademic = project.context.includes('UoM') || project.context.includes('University');

            return (
              <Reveal key={project.id} delayMs={index * 50}>
                <SpotlightCard className="group flex h-full flex-col">
                  <div className="flex h-full flex-col">
                    <ProjectCover project={project} />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-medium text-brand-300">
                          {project.context}
                        </span>
                        <span className="shrink-0 font-mono text-zinc-400">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-2 text-[17px] font-bold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {project.summary}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t.label}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#131420] px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                          >
                            <TechIcon name={t.icon} className="h-3.5 w-3.5 shrink-0" />
                            <span>{t.label}</span>
                          </span>
                        ))}
                      </div>

                      {/* Balanced Footer across every card */}
                      <div className="mt-auto pt-4">
                        <div className="flex items-center gap-2.5 border-t border-white/[0.07] pt-3.5">
                          {project.liveUrl || project.repoUrl ? (
                            <>
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-primary px-3 py-1.5 text-xs"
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
                                  className="btn-secondary px-3 py-1.5 text-xs"
                                >
                                  <GitHubIcon className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              )}
                            </>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                              {isAcademic ? (
                                <GraduationCap className="h-3.5 w-3.5 text-zinc-500" />
                              ) : (
                                <Building2 className="h-3.5 w-3.5 text-zinc-500" />
                              )}
                              <span>{coverMeta?.scope ?? project.category}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
