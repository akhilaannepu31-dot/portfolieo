"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const roles = portfolioData.personal.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex % roles.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 36);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Subtle animated ambient gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[130px]"
        />
        <motion.div
          animate={{ opacity: [0.3, 0.48, 0.3], scale: [1, 1.08, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 right-1/4 h-[380px] w-[380px] translate-x-1/3 rounded-full bg-cyan-500/15 blur-[130px]"
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Status */}
          {portfolioData.personal.isAvailable ? (
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {portfolioData.personal.availability}
            </div>
          ) : null}

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {portfolioData.personal.name}
            </span>
          </h1>

          <p className="mt-3 text-2xl font-bold text-slate-200 sm:text-3xl">
            {portfolioData.personal.role}
          </p>

          {/* Animated Typing Text */}
          <div className="mt-4 flex min-h-[2rem] items-center gap-2 font-mono text-sm text-cyan-300 sm:text-base">
            <Sparkles className="h-4 w-4 shrink-0 text-purple-400" />
            <span>{displayedText}</span>
            <span
              aria-hidden="true"
              className="inline-block h-5 w-0.5 animate-pulse bg-cyan-300"
            />
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {portfolioData.personal.heroDescription}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-purple-400" />
              {portfolioData.personal.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />
            <span>B.Tech AI &amp; ML (2022–2026)</span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-shadow hover:shadow-cyan-500/30"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={portfolioData.personal.resumeUrl}
              download="Annepu_Akhila_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-cyan-400/40 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-cyan-300" />
              Download Resume
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Connect
            </span>
            <a
              href={portfolioData.personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-purple-400/50 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.social.email}
              aria-label="Send Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="relative rounded-3xl bg-gradient-to-br from-purple-500/40 via-blue-500/30 to-cyan-400/40 p-[1.5px] shadow-2xl shadow-purple-950/50">
            <div className="relative overflow-hidden rounded-[22px] bg-[#080D1E] p-4 sm:p-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050816]">
                <Image
                  src={portfolioData.personal.profileImage}
                  alt={`${portfolioData.personal.name} profile illustration`}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Core Foundation
                  </p>
                  <p className="text-sm font-semibold text-slate-100">
                    Python • Java • TypeScript • Next.js
                  </p>
                </div>
                <span className="rounded-lg bg-cyan-400/15 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300">
                  AI &amp; ML
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
