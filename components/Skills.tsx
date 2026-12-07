"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Box,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Flame,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Triangle,
  Wrench,
} from "lucide-react";
import { portfolioData, type SkillCategoryId } from "@/data/portfolio";
import { SectionHeading } from "./MotionWrapper";

const iconMap: Record<string, typeof Code2> = {
  python: Terminal,
  c: Cpu,
  java: Code2,
  office: FileSpreadsheet,
  html: Globe,
  css: Palette,
  js: Code2,
  ts: Code2,
  react: Layers,
  nextjs: Triangle,
  tailwind: Palette,
  bootstrap: Layers,
  nodejs: Server,
  express: Server,
  api: Globe,
  auth: ShieldCheck,
  jwt: KeyRound,
  mongodb: Database,
  postgresql: Database,
  mysql: Database,
  firebase: Flame,
  git: GitBranch,
  github: GitBranch,
  postman: Send,
  vscode: Wrench,
  docker: Box,
  aws: Cloud,
  vercel: Triangle,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | SkillCategoryId
  >("all");

  const activeSkills = useMemo(
    () => portfolioData.skills.filter((skill) => skill.enabled),
    []
  );

  const visibleCategories = useMemo(
    () =>
      selectedCategory === "all"
        ? portfolioData.skillCategories
        : portfolioData.skillCategories.filter((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Languages, Frameworks & Cloud Tooling"
          description="Organized by stack layer. Resume fundamentals are tagged directly, and every item can be toggled in data/portfolio.ts."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-purple-500/20"
                : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
            }`}
          >
            All Skills ({activeSkills.length})
          </button>

          {portfolioData.skillCategories.map((cat) => {
            const count = activeSkills.filter(
              (s) => s.category === cat.id
            ).length;
            if (count === 0) return null;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  selectedCategory === cat.id
                    ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-purple-500/20"
                    : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Categorized Skill Cards */}
        <div className="space-y-10">
          {visibleCategories.map((category) => {
            const categorySkills = activeSkills.filter(
              (s) => s.category === category.id
            );
            if (categorySkills.length === 0) return null;

            return (
              <div key={category.id}>
                <div className="mb-4 flex flex-col justify-between gap-1 border-b border-white/10 pb-3 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="text-lg font-bold text-slate-100">
                      {category.label}
                    </h3>
                    <p className="text-xs text-slate-400 sm:text-sm">
                      {category.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-cyan-300">
                    {categorySkills.length} technologies
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {categorySkills.map((skill, idx) => {
                    const Icon = iconMap[skill.iconKey] || Code2;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        whileHover={{ y: -3 }}
                        className="group relative rounded-2xl border border-white/10 bg-[#090F22]/80 p-4 transition-all hover:border-cyan-400/40 hover:bg-[#0D1530]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-gradient-to-br from-purple-500/15 via-blue-500/15 to-cyan-500/15 text-cyan-300 transition-transform group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          {skill.fromResume ? (
                            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                              Resume
                            </span>
                          ) : null}
                        </div>

                        <h4 className="mt-3 text-sm font-semibold text-slate-100">
                          {skill.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {skill.detail}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
