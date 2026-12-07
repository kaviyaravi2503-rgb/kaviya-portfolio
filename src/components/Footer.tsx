import { FOUNDER_PROFILE } from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060f] py-12 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-slate-100">
            AI Intelligence. Scalable Systems.
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            Personal Freelance AI &amp; Web Engineering Studio by {FOUNDER_PROFILE.name} · {FOUNDER_PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300"
        >
          <a href="#services" className="hover:text-blue-400 transition-colors">
            Services
          </a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">
            Projects
          </a>
          <a href="#studio" className="hover:text-blue-400 transition-colors">
            Studio
          </a>
          <a href="#about" className="hover:text-blue-400 transition-colors">
            About
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`mailto:${FOUNDER_PROFILE.email}`}
            className="text-slate-300 hover:text-blue-400 transition-colors"
          >
            {FOUNDER_PROFILE.email}
          </a>
          <span aria-hidden="true" className="text-slate-700">·</span>
          <span className="font-mono text-slate-400 tabular-nums">
            +91 {FOUNDER_PROFILE.phone}
          </span>
        </div>
      </div>
    </footer>
  );
}
