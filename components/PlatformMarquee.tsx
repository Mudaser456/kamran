"use client";

import { Sparkles } from "lucide-react";

export default function PlatformMarquee({ platforms }: { platforms: string[] }) {
  const row = [...platforms, ...platforms];

  return (
    <div className="marquee-wrap overflow-hidden border-y border-white/10 bg-ink py-6 md:py-8">
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((half) => (
          <div
            key={half}
            className="flex items-center"
            aria-hidden={half === 1}
          >
            {row.map((p, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="whitespace-nowrap font-display text-2xl uppercase tracking-wide text-white/70 transition-colors hover:text-white md:text-3xl">
                  {p}
                </span>
                <Sparkles className="mx-8 size-4 shrink-0 text-accent md:mx-12" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
