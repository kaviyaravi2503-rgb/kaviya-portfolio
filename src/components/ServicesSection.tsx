import { motion } from 'motion/react';
import { ArrowRight, AudioLines, Cpu, LayoutTemplate, Workflow } from 'lucide-react';
import { InquiryServiceOption, STUDIO_SERVICES, StudioService } from '../data/studioData';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  onSelectService: (service: InquiryServiceOption) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'ai-agent-development':
      return Cpu;
    case 'ai-workflow-automation':
      return Workflow;
    case 'website-development':
      return LayoutTemplate;
    default:
      return AudioLines;
  }
}

function getAccentBarClass(color: StudioService['accentColor']) {
  switch (color) {
    case 'blue':
      return 'from-blue-500/80 to-cyan-400/60';
    case 'violet':
      return 'from-violet-500/80 to-blue-400/60';
    case 'indigo':
      return 'from-indigo-500/80 to-violet-400/60';
    case 'purple':
      return 'from-purple-500/80 to-indigo-400/60';
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative border-t border-slate-800/70 bg-[#060917] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-blue-400">
            Freelance Engineering Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
            What We Build
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Focused engineering across autonomous AI agents, reliable workflow automation, and responsive web applications built for real-world utility.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {STUDIO_SERVICES.map((service, idx) => {
            const Icon = getServiceIcon(service.id);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="h-full p-7 sm:p-8">
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-blue-400">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-sm font-medium text-slate-400 tabular-nums">
                            {service.index}
                          </span>
                        </div>
                        <div
                          aria-hidden="true"
                          className={`h-1 w-14 rounded-full bg-gradient-to-r ${getAccentBarClass(service.accentColor)}`}
                        />
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-blue-300/90">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {service.description}
                      </p>

                      <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-slate-800/80 pt-5 text-sm text-slate-300 sm:grid-cols-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-400"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.inquiryService)}
                        aria-label={`Start a project for ${service.title}`}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all duration-200 hover:border-blue-500/70 hover:bg-blue-600/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
                      >
                        Start a Project
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
