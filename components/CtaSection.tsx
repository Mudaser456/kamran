"use client";

import type { CtaContent } from "@/lib/content-types";
import { AccentButton, MaskedLine, Reveal } from "./ui";

export default function CtaSection({ data }: { data: CtaContent }) {
  /* Highlight the accent word inside line2, e.g. "And [Grow] Your Business" */
  let line2Parts: React.ReactNode[] = [data.line2];
  if (data.accentWord && data.line2.includes(data.accentWord)) {
    const [before, ...rest] = data.line2.split(data.accentWord);
    const after = rest.join(data.accentWord);
    line2Parts = [
      before,
      <span key="accent" className="text-accent">
        {data.accentWord}
      </span>,
      after,
    ];
  }

  return (
    <section id="contact" className="bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1200px] px-5 text-center md:px-8">
        <Reveal y={16}>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-accent">
            {data.overline}
          </p>
        </Reveal>

        <h2 className="font-display uppercase leading-[1.02] tracking-tight text-white">
          <MaskedLine delay={0.1}>
            <span className="text-[clamp(2.6rem,7vw,6rem)]">{data.line1}</span>
          </MaskedLine>
          <MaskedLine delay={0.25}>
            <span className="text-[clamp(2.6rem,7vw,6rem)]">{line2Parts}</span>
          </MaskedLine>
        </h2>

        <Reveal delay={0.35} y={24}>
          <div className="mt-12">
            <AccentButton href={data.buttonHref} big>
              {data.buttonLabel}
            </AccentButton>
          </div>
        </Reveal>

        <Reveal delay={0.45} y={16}>
          <p className="mt-8 text-sm text-zinc-500">{data.contactLine}</p>
        </Reveal>
      </div>
    </section>
  );
}
