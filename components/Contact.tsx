"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { portfolioData } from "@/data/portfolio";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { SectionHeading, SectionReveal } from "./MotionWrapper";

export function Contact() {
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus({ type: "idle", message: "" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setSubmitStatus({
          type: "error",
          message:
            result.error ||
            "Could not send your message. Please verify the fields or email directly.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          result.message || "Thank you! Your message has been sent successfully.",
      });
      reset();
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or reach out via email.",
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={portfolioData.contact.heading}
          description={portfolioData.contact.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Sidebar */}
          <SectionReveal className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#090F22]/85 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white">Direct Channels</h3>
              <p className="mt-1 text-xs text-slate-400">
                {portfolioData.contact.responseTime}
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                  <a
                    href={portfolioData.personal.social.email}
                    className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-cyan-300"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate font-medium">
                      {portfolioData.personal.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-200">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-medium">
                    {portfolioData.personal.phone}
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-200">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="font-medium">
                    {portfolioData.personal.location}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Developer Profiles
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={portfolioData.personal.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-purple-400/50 hover:text-white"
                  >
                    <GithubIcon className="h-4 w-4 text-purple-300" />
                    GitHub
                  </a>
                  <a
                    href={portfolioData.personal.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    <LinkedinIcon className="h-4 w-4 text-cyan-300" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Contact Form */}
          <SectionReveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl bg-gradient-to-br from-purple-500/25 via-blue-500/15 to-cyan-400/25 p-[1px]">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5 rounded-[15px] bg-[#090F22]/95 p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      {...register("name")}
                      className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                    {errors.name ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.name.message}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                      className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.email.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Full Stack Role / Project Collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    {...register("subject")}
                    className="w-full rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                  {errors.subject ? (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.subject.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me about your team, timeline, or project goals..."
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                    className="w-full resize-y rounded-xl border border-white/10 bg-[#050816] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                  {errors.message ? (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>

                {submitStatus.type !== "idle" ? (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                      submitStatus.type === "success"
                        ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                        : "border-rose-400/30 bg-rose-500/10 text-rose-200"
                    }`}
                  >
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    )}
                    <span>{submitStatus.message}</span>
                  </div>
                ) : null}

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/20 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
