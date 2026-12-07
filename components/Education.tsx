"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading } from "./MotionWrapper";

export function Education() {
  if (!portfolioData.educationSection.enabled) {
    return null;
  }

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Academic Background & Credentials"
          description="Academic milestones directly from Annepu Akhila's resume, paired with optional certification slots."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Column */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-cyan-300">
              <GraduationCap className="h-4 w-4" />
              Education
            </h3>

            {portfolioData.educationSection.education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="rounded-2xl border border-white/10 bg-[#090F22]/85 p-6 transition-colors hover:border-purple-400/35"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-white sm:text-lg">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-purple-200">
                      {edu.duration}
                    </span>
                    <span className="font-mono text-xs font-semibold text-cyan-300">
                      {edu.score}
                    </span>
                  </div>
                </div>

                {edu.highlights && edu.highlights.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                    {edu.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
                      >
                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            ))}
          </div>

          {/* Certifications Column */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-purple-300">
              <Award className="h-4 w-4" />
              Certifications (Editable)
            </h3>

            {portfolioData.educationSection.certifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-white/10 bg-[#090F22]/85 p-5 transition-colors hover:border-cyan-400/35"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-sm font-bold text-slate-100 sm:text-base">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                  {cert.isPlaceholder ? (
                    <span className="shrink-0 rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      Placeholder
                    </span>
                  ) : null}
                </div>

                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                  >
                    View Credential
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
