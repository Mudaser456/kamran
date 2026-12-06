"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { WhyChooseContent } from "@/lib/content-types";
import { EASE, SectionHeading } from "./ui";

export default function WhyChoose({ data }: { data: WhyChooseContent }) {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading overline={data.overline} title={data.title} />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Numbered list — clipped below lg so the x:-32 slide-in can
              never push content past the viewport edge (mobile px-5 < 32px) */}
          <div className="max-lg:overflow-x-clip">
            {data.items.map((r, i) => (
              <motion.div
                key={`${r.num}-${i}`}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                className={`group flex gap-6 py-7 md:gap-10 ${
                  i < data.items.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                <span className="font-display text-xl text-white/25 transition-colors duration-300 group-hover:text-accent md:text-2xl">
                  ({r.num})
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white md:text-xl">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {r.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, ease: EASE }}
            className="group relative overflow-hidden"
          >
            <div className="relative aspect-[3/4] w-full lg:aspect-[4/5]">
              <Image
                src={data.image}
                alt={data.imageAlt}
                fill
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
            <div className="absolute bottom-5 left-5 rounded-md border border-white/15 bg-ink/70 px-5 py-4 backdrop-blur-md">
              <p className="font-display text-2xl uppercase text-white md:text-3xl">
                {data.badgeTitle}{" "}
                <span className="text-accent">{data.badgeAccent}</span>
              </p>
              <p className="mt-1 text-xs text-zinc-300">{data.badgeSub}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
