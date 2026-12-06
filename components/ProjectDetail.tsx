"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import type { ProjectItem } from "@/lib/content-types";
import { asArray } from "@/lib/slug";
import { AccentButton, GhostButton, EASE, MaskedLine, Reveal } from "./ui";

/* Inline GitHub icon (brand icons were removed from lucide-react) */
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

/* Split "TikTok Shop — United Kingdom" into platform + market parts */
function splitTitle(title: string): { platform: string; market: string } {
  const parts = title.split("—").map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 2) return { platform: parts[0], market: parts[1] };
  return { platform: parts[0] || title, market: "Client Project" };
}

export default function ProjectDetail({
  project,
  next,
}: {
  project: ProjectItem;
  next: { title: string; slug: string } | null;
}) {
  const { platform, market } = splitTitle(project.title);
  const service = project.meta.split("·")[0].trim();
  const features = asArray<string>(project.features).filter(Boolean);
  const technologies = asArray<string>(project.technologies).filter(Boolean);
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  const facts = [
    { label: "Platform", value: platform },
    { label: "Market", value: market },
    { label: "Service", value: service || "E-Commerce" },
    { label: "Result", value: project.result, accent: true },
  ];

  return (
    <>
      {/* ─────────────────── Header + overview + image ─────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-40">
          {/* Back to projects */}
          <Reveal y={12}>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition-colors duration-300 hover:text-ink"
            >
              <ArrowLeft className="size-4" />
              All Projects
            </Link>
          </Reveal>

          {/* Title block */}
          <div className="mt-10 text-center">
            <Reveal y={16}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
                Case Study
              </p>
            </Reveal>
            <MaskedLine>
              <h1 className="font-display text-4xl uppercase leading-[1.02] tracking-tight text-ink md:text-6xl">
                {project.title}
              </h1>
            </MaskedLine>
            <Reveal delay={0.15} y={16}>
              <p className="mt-5 text-sm font-medium text-zinc-500 md:text-base">
                {project.meta}
              </p>
            </Reveal>
            {project.overview ? (
              <Reveal delay={0.22} y={16}>
                <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-zinc-600 md:text-base">
                  {project.overview}
                </p>
              </Reveal>
            ) : null}
          </div>

          {/* Hero image */}
          <Reveal y={40} className="mt-12 md:mt-16">
            <div className="group relative aspect-[4/3] overflow-hidden bg-zinc-100 sm:aspect-[16/9]">
              <Image
                src={project.img}
                alt={project.alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-4 left-4 rounded-md bg-ink/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                {project.result}
              </span>
            </div>
          </Reveal>

          {/* Fact strip */}
          <Reveal y={24} className="mt-12 md:mt-16">
            <dl className="grid grid-cols-2 gap-y-8 border-t border-zinc-200 pt-10 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="px-2 text-center lg:px-6">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-zinc-400">
                    {f.label}
                  </dt>
                  <dd
                    className={`mt-2.5 text-base font-semibold md:text-lg ${
                      f.accent ? "text-accent" : "text-ink"
                    }`}
                  >
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Purpose & problem */}
          <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2">
            {[
              { title: "Project Purpose", body: project.purpose },
              { title: "The Problem It Solves", body: project.problem },
            ].map(
              (block, bi) =>
                block.body ? (
                  <motion.div
                    key={block.title}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{
                      duration: 0.7,
                      delay: bi * 0.12,
                      ease: EASE,
                    }}
                    className="group border border-zinc-200 bg-zinc-50 p-8 transition-colors duration-300 hover:border-accent/50 md:p-10"
                  >
                    <p className="font-display text-sm uppercase tracking-[0.25em] text-accent">
                      {block.title}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 md:text-base">
                      {block.body}
                    </p>
                  </motion.div>
                ) : null,
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────── Key features + technologies ─────────────────── */}
      {features.length > 0 ? (
        <section className="bg-ink py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
              <Reveal y={16}>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
                  Key Features
                </p>
              </Reveal>
              <MaskedLine>
                <h2 className="font-display text-4xl uppercase leading-[1.02] tracking-tight text-white md:text-6xl">
                  What We Delivered
                </h2>
              </MaskedLine>
            </div>

            <div className="mx-auto max-w-4xl">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {features.map((f, i) => (
                  <motion.div
                    key={`${f}-${i}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}
                    className="group flex items-baseline gap-5 py-5 md:gap-8"
                  >
                    <span className="font-display text-lg text-accent md:text-xl">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-medium text-white transition-colors duration-300 group-hover:text-accent md:text-lg">
                      {f}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {technologies.length > 0 ? (
              <div className="mx-auto mt-16 max-w-4xl text-center">
                <Reveal y={16}>
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent">
                    Technologies Used
                  </p>
                </Reveal>
                <Reveal delay={0.12} y={20}>
                  <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
                    {technologies.map((t, i) => (
                      <li
                        key={`${t}-${i}`}
                        className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors duration-300 hover:border-accent hover:text-white md:text-sm"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ─────────────────── Development & contribution ─────────────────── */}
      {project.development || project.contribution ? (
        <section className="border-y border-white/5 bg-coal py-24 md:py-32">
          <div className="mx-auto max-w-[1200px] px-5 md:px-8">
            <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
              {project.development ? (
                <Reveal y={28}>
                  <h2 className="font-display text-2xl uppercase tracking-tight text-white md:text-3xl">
                    Development Details
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400 md:text-base">
                    {project.development}
                  </p>
                </Reveal>
              ) : null}
              {project.contribution ? (
                <Reveal y={28} delay={0.12}>
                  <h2 className="font-display text-2xl uppercase tracking-tight text-white md:text-3xl">
                    Our Contribution
                  </h2>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-400 md:text-base">
                    {project.contribution}
                  </p>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ─────────────────── CTA + next project ─────────────────── */}
      <section className="bg-ink py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-5 text-center md:px-8">
          <Reveal y={16}>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
              Ready When You Are
            </p>
          </Reveal>
          <h2 className="font-display uppercase leading-[1.02] tracking-tight text-white">
            <MaskedLine delay={0.1}>
              <span className="text-[clamp(2.2rem,6vw,4.5rem)]">
                Start a Similar
              </span>
            </MaskedLine>
            <MaskedLine delay={0.22}>
              <span className="text-[clamp(2.2rem,6vw,4.5rem)] text-accent">
                Project
              </span>
            </MaskedLine>
          </h2>

          <Reveal delay={0.35} y={24}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <AccentButton href="/#contact" big>
                Contact Now
              </AccentButton>
              {project.liveUrl ? (
                <GhostButton href={project.liveUrl}>
                  <Globe className="size-4" /> Live Demo
                </GhostButton>
              ) : null}
              {project.githubUrl ? (
                <GhostButton href={project.githubUrl}>
                  <GithubIcon className="size-4" /> GitHub
                </GhostButton>
              ) : null}
            </div>
          </Reveal>

          {!hasLinks ? (
            <Reveal delay={0.45} y={16}>
              <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-zinc-500">
                This is a live client store — demo and repository links are not
                public. Store details are shared on request.
              </p>
            </Reveal>
          ) : null}

          {/* Next project */}
          {next ? (
            <Reveal delay={0.2} y={24}>
              <div className="mx-auto mt-20 max-w-4xl border-t border-white/10 pt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Next Project
                </p>
                <Link
                  href={`/projects/${next.slug}`}
                  className="group mt-4 inline-flex flex-wrap items-center gap-3 text-left"
                >
                  <span className="font-display text-xl uppercase tracking-tight text-white transition-colors duration-300 group-hover:text-accent md:text-3xl">
                    {next.title}
                  </span>
                  <ArrowUpRight className="size-6 text-zinc-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                </Link>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
