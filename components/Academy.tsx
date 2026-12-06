"use client";

import { motion } from "framer-motion";
import type { AcademyContent } from "@/lib/content-types";
import { DynIcon } from "./IconMap";
import { AccentButton, EASE, SectionHeading } from "./ui";

export default function Academy({ data }: { data: AcademyContent }) {
  return (
    <section id="academy" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading
          dark={false}
          overline={data.overline}
          title={data.title}
          sub={data.sub}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((c, i) => (
            <motion.div
              key={`${c.title}-${i}`}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
              className="group border border-zinc-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-[0_20px_50px_rgba(10,10,10,0.08)]"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-md bg-zinc-100 text-ink transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                  <DynIcon name={c.icon} className="size-6" />
                </span>
                <span className="font-display text-lg text-zinc-200 transition-colors duration-300 group-hover:text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-base font-semibold text-ink">
                {c.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-zinc-500">
                {c.topics}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Fee / enrollment bar */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-14 flex flex-col items-center justify-between gap-8 bg-ink p-8 text-center md:flex-row md:p-10 md:text-left"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
              {data.feeLabel}
            </p>
            <p className="mt-2 font-display text-3xl uppercase text-white md:text-4xl">
              {data.fee} <span className="text-zinc-400">/ course</span>
            </p>
            <p className="mt-3 max-w-md text-sm text-zinc-400">{data.feeNote}</p>
          </div>
          <AccentButton href={data.enrollHref} big>
            {data.enrollLabel}
          </AccentButton>
        </motion.div>
      </div>
    </section>
  );
}
