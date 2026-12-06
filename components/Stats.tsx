"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import type { StatsContent } from "@/lib/content-types";
import { EASE, SectionHeading } from "./ui";

function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function Stats({ data }: { data: StatsContent }) {
  return (
    <section id="achievements" className="bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionHeading overline={data.overline} title={data.title} />

        <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
          {data.items.map((s, i) => (
            <motion.div
              key={`${s.label}-${i}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              /* min-h (not fixed h) so wrapped labels can always grow;
                 tighter padding below sm keeps the big number inside the
                 narrow 2-col cards on 320px screens */
              className="flex min-h-[200px] flex-col justify-between border border-white/5 bg-coal p-5 transition-colors duration-300 hover:border-accent/50 sm:p-7 md:min-h-[230px] md:p-8"
            >
              {/* clamp keeps the big number proportional on narrow phones
                  while md+ stays exactly as designed (60px) */}
              <span className="font-display text-[clamp(2.5rem,12vw,3rem)] text-white md:text-6xl">
                <Counter
                  to={s.value}
                  suffix={s.suffix}
                  decimals={s.decimals}
                />
              </span>
              <span className="text-sm text-zinc-400">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
