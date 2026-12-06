"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import type { ServicesContent } from "@/lib/content-types";
import { asArray } from "@/lib/slug";
import { DynIcon } from "./IconMap";
import { AccentButton, EASE, SectionHeading } from "./ui";

export default function Services({ data }: { data: ServicesContent }) {
  return (
    <section id="services" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading
          overline={data.overline}
          title={data.title}
          sub={data.sub}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((s, i) => (
            <motion.div
              key={`${s.title}-${i}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
              className="group flex min-h-[270px] flex-col border border-white/5 bg-coal p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
              <span className="flex size-12 items-center justify-center rounded-md bg-white/5 text-white transition-all duration-300 group-hover:bg-accent">
                <DynIcon name={s.icon} className="size-6" />
              </span>
              <h3 className="mt-9 text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {s.desc}
              </p>
              {/* What's included */}
              {asArray<string>(s.includes).filter(Boolean).length > 0 ? (
                <ul className="mt-5 space-y-2.5 border-t border-white/5 pt-5">
                  {asArray<string>(s.includes)
                    .filter(Boolean)
                    .map((it, ii) => (
                      <li
                        key={`${it}-${ii}`}
                        className="flex items-start gap-2.5 text-[13px] leading-snug text-zinc-300"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                        {it}
                      </li>
                    ))}
                </ul>
              ) : null}
              {/* Card CTA */}
              <a
                href="#contact"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent transition-colors duration-300 hover:text-white"
              >
                Get a Quote
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-14 text-center"
        >
          <AccentButton href="#contact" big>
            Contact Now
          </AccentButton>
        </motion.div>
      </div>
    </section>
  );
}
