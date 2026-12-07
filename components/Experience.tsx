"use client";

import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MapPin,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading, SectionReveal } from "./MotionWrapper";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Timeline & Initiatives"
          description="Structured timeline slots ready for your engineering roles and internships, paired with real co-curricular initiatives from your resume."
        />

        {/* Vertical Timeline */}
        <div className="relative ml-3 border-l border-purple-500/30 pl-6 sm:ml-6 sm:pl-10">
          {portfolioData.experience.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative mb-10 last:mb-0"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#050816] shadow-[0_0_12px_rgba(34,211,238,0.65)] sm:-left-[49px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
              </span>

              <div className="rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-cyan-500/20 p-[1px]">
                <div className="rounded-[15px] bg-[#090F22]/95 p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-white sm:text-xl">
                          {item.role}
                        </h3>
                        {item.isPlaceholder ? (
                          <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                            Editable Placeholder
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1 text-xs text-slate-400 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-purple-400" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  <div className="mt-5 grid gap-5 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {item.responsibilities.map((resp, rIdx) => (
                          <li
                            key={rIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Major Achievements
                      </h4>
                      <ul className="space-y-2">
                        {item.achievements.map((ach, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm"
                          >
                            <Award className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Real Co-Curricular & Community Activities from Resume */}
        <SectionReveal className="mt-12" delay={0.1}>
          <div className="rounded-2xl border border-white/10 bg-[#090F22]/75 p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-cyan-300">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">
                  Co-Curricular &amp; Community Involvement (Resume)
                </h3>
                <p className="text-xs text-slate-400">
                  Verified leadership, volunteering, and creative contributions
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {portfolioData.coCurricular.map((activity) => (
                <div
                  key={activity.title}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <h4 className="text-sm font-semibold text-slate-100">
                    {activity.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-purple-300">
                    {activity.organization}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
