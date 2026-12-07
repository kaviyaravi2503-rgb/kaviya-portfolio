import { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  FOUNDER_PROFILE,
  INQUIRY_SERVICES,
  InquiryServiceOption,
} from '../data/studioData';
import {
  InquiryFormState,
  InquiryValidationErrors,
  buildMailtoHref,
  formatInquiryBrief,
  validateInquiry,
} from '../utils/studioLogic';

interface StudioInquirySectionProps {
  preselectedService: InquiryServiceOption;
  preselectedNote: string;
}

export function StudioInquirySection({
  preselectedService,
  preselectedNote,
}: StudioInquirySectionProps) {
  const [form, setForm] = useState<InquiryFormState>({
    clientName: '',
    email: '',
    service: preselectedService,
    budget: BUDGET_OPTIONS[1],
    description: preselectedNote,
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: preselectedService,
      description: preselectedNote ? preselectedNote : prev.description,
    }));
    setPreparedBrief(null);
  }, [preselectedService, preselectedNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      setPreparedBrief(null);
      return;
    }
    setErrors({});
    setPreparedBrief(formatInquiryBrief(form));
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = buildMailtoHref(form, FOUNDER_PROFILE.email);

  return (
    <section
      id="studio"
      className="relative border-t border-slate-800/70 bg-[#060917] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Studio Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-blue-400">
              Freelance Studio
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl text-balance">
              Have an Idea? Let&apos;s Engineer It.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              From intelligent AI agents to complete business websites, let&apos;s turn your ideas into practical digital solutions.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-800/80 pt-8 text-sm">
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  Direct Collaboration with Kaviya R.
                </h3>
                <p className="mt-1 leading-relaxed text-slate-400">
                  Every project is scoped, designed, and engineered directly by the founder — clear communication from architecture outline to working delivery.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  How Inquiries Are Submitted
                </h3>
                <p className="mt-1 leading-relaxed text-slate-400">
                  This static portfolio site does not use a server database. Submitting the form validates your brief and prepares an email draft addressed directly to{' '}
                  <a
                    href={`mailto:${FOUNDER_PROFILE.email}`}
                    className="text-blue-400 underline decoration-blue-400/40 underline-offset-4 hover:text-blue-300"
                  >
                    {FOUNDER_PROFILE.email}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-xs text-slate-400">
                <div>
                  <span className="block text-slate-500">Email</span>
                  <a
                    href={`mailto:${FOUNDER_PROFILE.email}`}
                    className="mt-0.5 inline-block font-medium text-slate-200 hover:text-blue-400"
                  >
                    {FOUNDER_PROFILE.email}
                  </a>
                </div>
                <div>
                  <span className="block text-slate-500">Phone</span>
                  <a
                    href={`tel:+91${FOUNDER_PROFILE.phone}`}
                    className="mt-0.5 inline-block font-mono font-medium text-slate-200 hover:text-blue-400 tabular-nums"
                  >
                    +91 {FOUNDER_PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form / Email Fallback Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/90 p-6 sm:p-8">
              {preparedBrief ? (
                <div data-testid="inquiry-ready-state" className="space-y-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-blue-400">
                      Email Draft Prepared
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-slate-50">
                      Ready to Send Your Project Brief
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      Because no backend server is connected to this site, send your validated brief using your email app below or copy it to paste into any mail client.
                    </p>
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#050711] p-4 font-mono text-xs leading-relaxed text-slate-300 whitespace-pre-wrap">
                    {preparedBrief}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500 whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open in Email App
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-slate-600 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-blue-400" aria-hidden="true" />
                          Brief Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Brief
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreparedBrief(null)}
                      className="ml-auto text-xs font-semibold text-slate-400 hover:text-slate-200 cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Client Name
                      </label>
                      <input
                        id="client-name"
                        name="clientName"
                        type="text"
                        required
                        value={form.clientName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, clientName: e.target.value }))
                        }
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.clientName)}
                        className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#050711] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                      {errors.clientName && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.clientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="client-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="you@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#050711] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="service-required"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Service Required
                      </label>
                      <select
                        id="service-required"
                        name="service"
                        value={form.service}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            service: e.target.value as InquiryServiceOption,
                          }))
                        }
                        className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#050711] px-3.5 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      >
                        {INQUIRY_SERVICES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="project-budget"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Project Budget
                      </label>
                      <select
                        id="project-budget"
                        name="budget"
                        value={form.budget}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, budget: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.budget)}
                        className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#050711] px-3.5 py-2.5 text-sm text-slate-100 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                      >
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-description"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Project Description
                    </label>
                    <textarea
                      id="project-description"
                      name="description"
                      rows={4}
                      required
                      value={form.description}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, description: e.target.value }))
                      }
                      placeholder="Describe what you want to build, key workflows, or timeline goals..."
                      aria-invalid={Boolean(errors.description)}
                      className="mt-2 w-full rounded-lg border border-slate-700/90 bg-[#050711] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                    {errors.description && (
                      <p role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-400">
                      Prepares a verified email brief for direct sending (no backend storage).
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:from-blue-500 hover:to-violet-500 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Prepare Project Brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
