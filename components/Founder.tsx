"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { FounderContent } from "@/lib/content-types";
import { EASE, SectionHeading } from "./ui";

export default function Founder({ data }: { data: FounderContent }) {
  return (
    <section id="about" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading overline={data.overline} title={data.title} />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="group relative overflow-hidden"
          >
            <div className="relative aspect-[4/3] w-full lg:aspect-[4/5]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-5 left-5 rounded-md border border-white/15 bg-ink/70 px-5 py-3 backdrop-blur-md">
              <p className="font-display text-lg uppercase text-white md:text-xl">
                {data.name}
              </p>
              <p className="text-xs text-accent">{data.role}</p>
            </div>
          </motion.div>

          {/* Bio + experience list */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-display text-3xl uppercase text-white md:text-4xl"
            >
              {data.name}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-accent"
            >
              {data.role}, EverestEcom
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="mt-6 text-sm leading-relaxed text-zinc-400 md:text-base"
            >
              {data.bio}
            </motion.p>

            {/* Clipped below lg so the x:32 slide-in rows can never push
                content past the viewport edge (mobile px-5 < 32px) */}
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10 max-lg:overflow-x-clip">
              {data.experience.map((e, i) => (
                <motion.div
                  key={`${e.role}-${i}`}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="text-base font-semibold text-white transition-colors duration-300 group-hover:text-accent md:text-lg">
                    {e.role}
                  </span>
                  <span className="text-right text-xs text-zinc-500 md:text-[13px]">
                    {e.detail}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="group border border-white/5 bg-coal p-8 transition-colors duration-300 hover:border-accent/50 md:p-10"
          >
            <p className="font-display text-sm uppercase tracking-[0.25em] text-accent">
              Our Mission
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-base">
              {data.mission}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
            className="group border border-white/5 bg-coal p-8 transition-colors duration-300 hover:border-accent/50 md:p-10"
          >
            <p className="font-display text-sm uppercase tracking-[0.25em] text-accent">
              Our Vision
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 md:text-base">
              {data.vision}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
