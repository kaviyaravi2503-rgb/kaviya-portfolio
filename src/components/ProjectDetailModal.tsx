import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { InquiryServiceOption, StudioProject } from '../data/studioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectDetailModalProps {
  project: StudioProject | null;
  onClose: () => void;
  onInquireSimilar: (service: InquiryServiceOption, projectTitle: string) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onInquireSimilar,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b1022] p-5 sm:p-6 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs">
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
              <span className="text-slate-400">{project.category}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-50"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 aspect-[21/9] w-full overflow-hidden rounded-xl border border-slate-800 bg-[#070c1c]">
          <ProjectVisual visualType={project.visualType} />
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-blue-300">
              Problem Context
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              {project.problem}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-blue-300">
              System Architecture
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              {project.architecture}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold tracking-wide text-blue-300">
              Workflow Execution
            </h4>
            <ol className="mt-1.5 space-y-1.5 text-sm text-slate-300">
              {project.workflowSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-blue-400 mt-0.5 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-slate-800 pt-3">
            <h4 className="text-xs font-semibold tracking-wide text-blue-300">
              Technologies &amp; Focus
            </h4>
            <p className="mt-1 text-sm text-slate-300">
              {project.techStack.join(' · ')}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-400">
            {project.kind === 'built'
              ? 'Built Project: Engineered personally by Kaviya R. as part of hands-on AI & full-stack portfolio work. Source walkthroughs and demos can be shared directly on request.'
              : 'Website Concept: Interactive UI/UX concept exploring modern layout and frontend architecture for freelance client builds.'}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-slate-600 hover:text-white cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onInquireSimilar(project.inquiryService, project.title)}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white hover:from-blue-500 hover:to-violet-500 cursor-pointer"
          >
            Inquire About Similar Build
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
