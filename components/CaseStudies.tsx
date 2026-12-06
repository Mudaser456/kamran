"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectsContent } from "@/lib/content-types";
import { projectSlug } from "@/lib/slug";
import { EASE, SectionHeading } from "./ui";

export default function CaseStudies({ data }: { data: ProjectsContent }) {
  return (
    <section id="projects" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading
          dark={false}
          overline={data.overline}
          title={data.title}
          sub={data.sub}
        />

        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-20">
          {data.items.map((c, i) => (
            <motion.article
              key={`${c.title}-${i}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: EASE }}
            >
              <Link href={`/projects/${projectSlug(c)}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                  <Image
                    src={c.img}
                    alt={c.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  {/* result badge */}
                  <span className="absolute bottom-4 left-4 rounded-md bg-ink/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                    {c.result}
                  </span>
                  {/* hover arrow */}
                  <span className="absolute right-4 top-4 flex size-11 translate-y-2 items-center justify-center rounded-md bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-500">{c.meta}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-accent">
                  View Project
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-zinc-400">{data.footnote}</p>
      </div>
    </section>
  );
}
