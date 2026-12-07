"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { portfolioData, type ProjectCategory } from "@/data/portfolio";
import { SectionHeading } from "./MotionWrapper";

const categories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Frontend",
  "Backend & Systems",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioData.projects;
    return portfolioData.projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Builds & Editable Showcase"
          description="Clean, scalable architecture templates ready to link directly to your deployed demos and GitHub repositories."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/20"
                  />
                ) : null}
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500/25 via-blue-500/15 to-cyan-400/25 p-[1px] transition-shadow hover:shadow-2xl hover:shadow-purple-950/50"
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[15px] bg-[#090F22]/95">
                  {/* Project Screenshot */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050816]">
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090F22] via-transparent to-transparent opacity-60" />

                    <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-[#050816]/85 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md">
                        <FolderGit2 className="h-3 w-3" />
                        {project.category}
                      </span>
                      {project.isPlaceholder ? (
                        <span className="rounded-full border border-amber-400/30 bg-[#050816]/85 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                          Placeholder
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <ul className="mt-4 space-y-1.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-purple-400/20 bg-purple-500/10 px-2.5 py-1 font-mono text-xs text-purple-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        GitHub Repo
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600/80 to-cyan-500/80 px-4 py-2 text-xs font-semibold text-white transition hover:from-purple-500 hover:to-cyan-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
