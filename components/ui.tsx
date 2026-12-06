"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/* ---------------------------------- Ease ---------------------------------- */
export const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------- Scroll reveal wrapper -------------------------- */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------- Masked line reveal -----------------------------
 * NOTE: whileInView must sit on the OUTER (unclipped) wrapper. If it sits on
 * the inner translated span, the IntersectionObserver sees it fully clipped
 * by the overflow-hidden parent and the animation never fires.
 * -------------------------------------------------------------------------- */
export function MaskedLine({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.span
      className={`block overflow-hidden ${className ?? ""}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: "112%" },
          visible: { y: 0 },
        }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/* --------------------------- Section heading ------------------------------ */
export function SectionHeading({
  overline,
  title,
  dark = true,
  sub,
}: {
  overline: string;
  title: string;
  dark?: boolean;
  sub?: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
      <Reveal y={16}>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
          {overline}
        </p>
      </Reveal>
      <MaskedLine>
        <h2
          className={`font-display text-4xl uppercase leading-[1.02] tracking-tight md:text-6xl ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </MaskedLine>
      {sub ? (
        <Reveal delay={0.15} y={16}>
          <p
            className={`mt-5 text-sm leading-relaxed md:text-base ${
              dark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            {sub}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* -------------------------------- Buttons --------------------------------- */
export function AccentButton({
  children,
  href = "#contact",
  className,
  big = false,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  big?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-md bg-accent font-semibold text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_32px_rgba(37,99,235,0.45)] ${
        big ? "px-10 py-4 text-base" : "px-6 py-3 text-sm"
      } ${className ?? ""}`}
    >
      {children}
      <ArrowUpRight
        className={`transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
          big ? "size-5" : "size-4"
        }`}
      />
    </a>
  );
}

export function GhostButton({
  children,
  href,
  dark = true,
  className,
}: {
  children: ReactNode;
  href: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-md border px-6 py-3 text-sm font-semibold transition-all duration-300 ${
        dark
          ? "border-white/20 text-white hover:border-accent hover:text-accent"
          : "border-zinc-300 text-ink hover:border-accent hover:text-accent"
      } ${className ?? ""}`}
    >
      {children}
    </a>
  );
}
