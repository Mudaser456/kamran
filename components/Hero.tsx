"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { HeroContent } from "@/lib/content-types";
import { EASE, GhostButton, AccentButton } from "./ui";

export default function Hero({ data }: { data: HeroContent }) {
  return (
    <section id="home" className="relative overflow-hidden bg-ink">
      {/* ambient glow */}
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-20 pt-32 md:px-8 md:pt-40">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-6">
          {/* Left column: greeting + paragraph + CTAs */}
          <div className="flex flex-col justify-end">
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="text-2xl font-medium text-white md:text-[28px]"
            >
              {data.greeting}{" "}
              <span className="font-bold">
                {data.brandName.split("Ecom")[0]}
                <span className="text-accent">
                  {data.brandName.includes("Ecom") ? "Ecom" : ""}
                </span>
              </span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-400"
            >
              {data.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <AccentButton href={data.primaryCta.href}>
                {data.primaryCta.label}
              </AccentButton>
              <GhostButton href={data.secondaryCta.href}>
                {data.secondaryCta.label}
              </GhostButton>
            </motion.div>
          </div>

          {/* Right column: massive display title */}
          <h1 className="font-display uppercase leading-[0.94] tracking-tight text-white">
            {data.titleLines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  className={`block text-[clamp(3.4rem,9.5vw,9.5rem)] ${
                    i === data.titleLines.length - 1 ? "text-accent" : ""
                  }`}
                  initial={{ y: "112%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.25 + i * 0.15,
                    ease: EASE,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Hero image */}
        <motion.div
          initial={{ clipPath: "inset(10% 6% 10% 6%)", opacity: 0 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.7, ease: EASE }}
          className="group relative mt-16 overflow-hidden md:mt-24"
        >
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
            <Image
              src={data.image}
              alt="EverestEcom — e-commerce growth"
              fill
              priority
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
          </div>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4, ease: EASE }}
            className="absolute right-4 top-4 flex items-center gap-2.5 rounded-md border border-white/15 bg-ink/60 px-4 py-2.5 backdrop-blur-md md:right-6 md:top-6"
          >
            <span className="pulse-dot size-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-white">
              {data.availabilityText}
            </span>
          </motion.div>

          {/* banner-style overlay: logo + GROW tag + message */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.55, ease: EASE }}
            className="absolute bottom-4 left-4 flex items-center gap-4 md:bottom-6 md:left-6 md:gap-5"
          >
            {data.overlay.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={data.overlay.logoUrl}
                alt=""
                className="hidden h-12 w-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:block md:h-14"
              />
            ) : null}
            <div className="flex flex-col items-start gap-1.5 md:gap-2">
              <span className="rounded-sm bg-yellow-400 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-widest text-black shadow-[0_0_20px_rgba(250,204,21,0.35)] md:px-3 md:py-1 md:text-xs">
                {data.overlay.tagText}
              </span>
              <span className="font-display text-lg uppercase leading-none tracking-wide text-green-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-xl md:text-3xl">
                {data.overlay.message}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
