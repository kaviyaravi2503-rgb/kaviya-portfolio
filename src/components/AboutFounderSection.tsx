import { Award, Briefcase, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { FOUNDER_PROFILE } from '../data/studioData';

export function AboutFounderSection() {

  return (
    <section
      id="about"
      className="relative border-t border-slate-800/70 bg-[#050711] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Founder Overview Header */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-purple-400">
              Founder &amp; Builder
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {FOUNDER_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-base font-semibold text-blue-400">
              {FOUNDER_PROFILE.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {FOUNDER_PROFILE.summary}
            </p>

            {/* Contact Details */}
            <div className="mt-7 space-y-3 border-t border-slate-800/80 pt-6 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{FOUNDER_PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href={`mailto:${FOUNDER_PROFILE.email}`}
                  className="hover:text-blue-400 transition-colors"
                >
                  {FOUNDER_PROFILE.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href={`tel:+91${FOUNDER_PROFILE.phone}`}
                  className="font-mono tabular-nums hover:text-blue-400 transition-colors"
                >
                  {FOUNDER_PROFILE.phone}
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${FOUNDER_PROFILE.email}?subject=${encodeURIComponent('GitHub & Project Code Request')}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
              >
                Request GitHub Repositories
              </a>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Languages: {FOUNDER_PROFILE.languages.join(' · ')}
            </p>
          </div>

          {/* Right Credentials & Technical Matrix */}
          <div className="lg:col-span-7 space-y-8">
            {/* Education & Internship */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/85 p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                  <GraduationCap className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <h3 className="font-display">Education</h3>
                </div>
                <div className="mt-5 space-y-5">
                  {FOUNDER_PROFILE.education.map((edu) => (
                    <div key={edu.degree} className="border-t border-slate-800/80 pt-4 first:border-t-0 first:pt-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-semibold text-slate-100">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono text-xs text-blue-400 tabular-nums">
                        {edu.score}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/85 p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                  <Briefcase className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <h3 className="font-display">Internship Experience</h3>
                </div>
                <div className="mt-5">
                  <h4 className="text-sm font-semibold text-slate-100">
                    {FOUNDER_PROFILE.internship.role}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-violet-300">
                    {FOUNDER_PROFILE.internship.company}
                  </p>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
                    {FOUNDER_PROFILE.internship.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-400"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Certifications & Academic Foundations */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/85 p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                  <Award className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <h3 className="font-display">Certifications</h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {FOUNDER_PROFILE.certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="border-t border-slate-800/80 pt-3 first:border-t-0 first:pt-0"
                    >
                      <p className="text-sm font-medium text-slate-100">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/85 p-6">
                <h3 className="font-display text-sm font-semibold text-slate-100">
                  Academic Foundations
                </h3>
                <div className="mt-4 space-y-4">
                  {FOUNDER_PROFILE.academicFoundations.map((proj) => (
                    <div
                      key={proj.title}
                      className="border-t border-slate-800/80 pt-3 first:border-t-0 first:pt-0"
                    >
                      <h4 className="text-sm font-semibold text-slate-100">
                        {proj.title}
                      </h4>
                      <p className="mt-0.5 font-mono text-[11px] text-blue-400">
                        {proj.stack}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {proj.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Skills Matrix */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b1022]/85 p-6">
              <h3 className="font-display text-sm font-semibold text-slate-100">
                Technical Skills
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {FOUNDER_PROFILE.skillGroups.map((group) => (
                  <div key={group.group}>
                    <h4 className="text-xs font-semibold tracking-wide text-blue-400">
                      {group.group}
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-300">
                      {group.items.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
