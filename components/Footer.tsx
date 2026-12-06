"use client";

import { Globe, Mail } from "lucide-react";
import type { FooterContent } from "@/lib/content-types";
import { Reveal } from "./ui";

/* Inline Instagram icon (brand icons were removed from lucide-react) */
function InstagramIcon({
  className,
  strokeWidth = 1.6,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Footer({
  data,
  logoUrl,
}: {
  data: FooterContent;
  logoUrl: string;
}) {
  const socials = [
    { icon: InstagramIcon, href: data.instagramUrl, label: "Instagram" },
    { icon: Mail, href: `mailto:${data.email}`, label: "Email" },
    { icon: Globe, href: data.websiteUrl, label: "Website" },
  ];

  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand + quick contact */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logoUrl}
                  alt="EverestEcom logo"
                  className="h-12 w-auto"
                />
              ) : (
                <span className="text-2xl font-bold tracking-tight text-white">
                  Everest<span className="text-accent">Ecom</span>
                </span>
              )}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              {data.description}
            </p>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Quick Contact
            </p>
            <a
              href={`mailto:${data.email}`}
              className="mt-2 inline-block text-lg font-bold text-white transition-colors hover:text-accent"
            >
              {data.email}
            </a>

            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-accent hover:bg-accent hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                >
                  <s.icon className="size-[18px]" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {data.columns.map((col, ci) => (
            <Reveal key={`${col.title}-${ci}`} delay={0.1 * ci} y={20}>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  {col.title}
                </p>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l, li) => (
                    <li key={`${l.label}-${li}`}>
                      <a
                        href={l.href}
                        className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} EverestEcom. All rights reserved.
          </p>
          <p className="text-center text-xs text-zinc-500 md:text-right">
            {data.taglineA} <span className="text-zinc-300">{data.taglineB}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
