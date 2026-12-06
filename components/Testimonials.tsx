"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import type { TestimonialsContent } from "@/lib/content-types";
import { DynIcon } from "./IconMap";
import { EASE, SectionHeading } from "./ui";

const PER_PAGE = 3;

export default function Testimonials({ data }: { data: TestimonialsContent }) {
  const total = Math.max(1, data.items.length);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || pages < 2) return;
    const t = setInterval(() => setPage((p) => (p + 1) % pages), 6000);
    return () => clearInterval(t);
  }, [paused, pages]);

  const visible = data.items.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <section
      className="bg-ink py-24 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading overline={data.overline} title={data.title} />

        {/* Carousel viewport — clips the x:±48 enter/exit slides at the
            frame edge so transitions never shift the page sideways */}
        <div className="relative min-h-[300px] overflow-x-clip md:min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -48 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid gap-5 md:grid-cols-3"
            >
              {visible.map((r) => (
                <div
                  key={r.name + r.origin}
                  className="flex flex-col border border-white/5 bg-coal p-8 transition-colors duration-300 hover:border-accent/40"
                >
                  <div className="flex gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                  <div className="mt-7 flex items-center gap-3.5">
                    <span className="flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white">
                      <DynIcon name={r.icon} className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {r.name}
                      </p>
                      <p className="text-xs text-zinc-500">{r.origin}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            aria-label="Previous reviews"
            onClick={() => setPage((p) => (p - 1 + pages) % pages)}
            className="flex size-11 items-center justify-center border border-white/15 bg-coal text-white transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex items-center gap-2 px-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                aria-label={`Go to reviews page ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === page
                    ? "w-8 bg-accent"
                    : "w-3 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next reviews"
            onClick={() => setPage((p) => (p + 1) % pages)}
            className="flex size-11 items-center justify-center bg-accent text-white transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_24px_rgba(37,99,235,0.45)]"
          >
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
