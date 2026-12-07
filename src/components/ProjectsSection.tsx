import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectFilter, STUDIO_PROJECTS, StudioProject } from '../data/studioData';
import { filterProjects } from '../utils/studioLogic';
import { ProjectVisual } from './ProjectVisual';
import { TiltCard } from './TiltCard';

interface ProjectsSectionProps {
  onSelectProject: (project: StudioProject) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const { items, counts } = useMemo(
    () => filterProjects(STUDIO_PROJECTS, filter),
    [filter],
  );

  const filterTabs: { id: ProjectFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: counts.all },
    { id: 'built', label: 'Built Projects', count: counts.built },
    { id: 'concept', label: 'Website Concepts', count: counts.concept },
  ];

  return (
    <section
      id="projects"
      className="relative border-t border-slate-800/70 bg-[#050711] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-violet-400">
              Portfolio &amp; Explorations
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Engineered Projects &amp; Web Concepts
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Five actual AI, automation, and full-stack software builds alongside three responsive website concept designs.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 self-start lg:self-auto"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">
                    ({tab.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-testid="projects-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard className="h-full flex flex-col justify-between p-5">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    {/* Visual Preview */}
                    <div className="aspect-[2/1] w-full overflow-hidden rounded-xl border border-slate-800/80 bg-[#070c1c]">
                      <ProjectVisual visualType={project.visualType} />
                    </div>

                    {/* Clean Unboxed Metadata Line (Zero Pill Enclosures) */}
                    <div className="mt-5 flex items-center gap-2 text-xs">
                      <span className="font-mono text-slate-400 tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span
                        className={
                          project.kind === 'built'
                            ? 'font-semibold text-blue-400'
                            : 'font-semibold text-purple-400'
                        }
                      >
                        {project.kindLabel}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400 truncate">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-slate-50">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-800/80 pt-4">
                    {/* Unboxed Tech Stack with Typographic Separators */}
                    <p className="text-xs leading-relaxed text-slate-400">
                      {project.techStack.slice(0, 4).join(' · ')}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect architecture for ${project.title}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm cursor-pointer"
                    >
                      Inspect Architecture
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
