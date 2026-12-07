"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Database, Gauge, Layers, Sparkles } from "lucide-react";
import { portfolioData, type AchievementStat } from "@/data/portfolio";
import { SectionHeading, SectionReveal } from "./MotionWrapper";

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const focusIcons = [Layers, Code2, Database, Gauge];

function StatCard({ stat, index }: { stat: AchievementStat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl bg-gradient-to-br from-purple-500/25 via-blue-500/15 to-cyan-400/25 p-[1px]"
    >
      <div className="flex h-full flex-col justify-between rounded-[15px] bg-[#090F22]/95 p-6 backdrop-blur-sm">
        <div>
          <p className="bg-gradient-to-r from-purple-300 via-blue-300 to-cyan-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            <AnimatedCounter target={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-2 text-base font-semibold text-slate-100">
            {stat.label}
          </p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          {stat.sublabel}
        </p>
      </div>
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={portfolioData.about.headline}
          description="Combining formal AI & ML computer science fundamentals with practical full-stack web architecture."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative + Resume Profile Details */}
          <SectionReveal className="space-y-6 lg:col-span-7">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#090F22]/75 p-6 backdrop-blur-md sm:p-8">
              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}

              {/* Career Objective callout from Resume */}
              <div className="mt-4 rounded-xl border border-purple-500/25 bg-purple-500/10 p-4">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Career Objective (Resume)
                </p>
                <p className="mt-1.5 text-sm italic leading-relaxed text-slate-200">
                  &ldquo;{portfolioData.personal.resumeObjective}&rdquo;
                </p>
              </div>

              {/* Traits & Spoken Languages from Resume */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {portfolioData.about.traits.map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                  >
                    {trait}
                  </span>
                ))}
                {portfolioData.about.languagesKnown.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                  >
                    Speaks: {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Four Core Focus Areas */}
            <div className="grid gap-4 sm:grid-cols-2">
              {portfolioData.about.focusAreas.map((area, index) => {
                const Icon = focusIcons[index % focusIcons.length];
                return (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-white/10 bg-[#090F22]/70 p-5 transition-colors hover:border-blue-400/35"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </SectionReveal>

          {/* Editable Achievement Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {portfolioData.about.stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
