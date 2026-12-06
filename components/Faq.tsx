"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqContent } from "@/lib/content-types";
import { EASE, SectionHeading } from "./ui";

export default function Faq({ data }: { data: FaqContent }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading dark={false} overline={data.overline} title={data.title} />

        <div className="mx-auto max-w-3xl">
          <div className="border-y border-zinc-200">
            {data.items.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={`${f.q}-${i}`}
                  className={
                    i < data.items.length - 1 ? "border-b border-zinc-200" : ""
                  }
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={`text-base font-semibold transition-colors duration-300 md:text-lg ${
                        isOpen ? "text-accent" : "text-ink"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-md transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-accent text-white"
                          : "bg-zinc-100 text-ink"
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pr-12 text-sm leading-relaxed text-zinc-500 md:text-[15px]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
