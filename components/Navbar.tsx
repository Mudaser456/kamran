"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { NavLink } from "@/lib/content-types";

export default function Navbar({
  logoUrl,
  links,
}: {
  logoUrl: string;
  links: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  /* On subpages (e.g. /projects/x) section anchors must point back
   * at the homepage: "#services" → "/#services". */
  const onHome = pathname === "/";
  const anchor = (href: string) => (onHome ? href : `/${href}`);

  /* Scrollspy — highlight the section currently in view */
  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", "")).filter(Boolean);
    if (!ids.length) return;
    const onScroll = () => {
      const y = window.scrollY + 170;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      /* at the very bottom, activate the last section */
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [links]);

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5"
    >
      {/* ── floating glossy capsule ── */}
      <nav className="glass-pill relative mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 rounded-full pl-4 pr-2 sm:h-[64px] sm:pl-5 sm:pr-2.5">
        {/* Logo */}
        <a href={anchor("#home")} className="flex shrink-0 items-center gap-2.5">
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt="EverestEcom logo"
              className="h-9 w-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:h-10"
            />
          ) : (
            <span className="text-lg font-bold tracking-tight text-white">
              Everest<span className="text-accent">Ecom</span>
            </span>
          )}
        </a>

        {/* Desktop links — sliding glossy active pill */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const id = l.href.replace("#", "");
            const isActive = active === id && id !== "";
            return (
              <li key={`${l.label}-${l.href}`}>
                <a
                  href={anchor(l.href)}
                  className={`relative block rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-300/90 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        bounce: 0.22,
                        duration: 0.55,
                      }}
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.04),0_4px_14px_rgba(0,0,0,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={anchor("#contact")}
            className="glossy-accent group hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[13px] font-semibold text-white transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(37,99,235,0.6),inset_0_1px_0_rgba(255,255,255,0.35)] sm:inline-flex"
          >
            Contact
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className={`inline-flex size-10 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${
              open
                ? "border-accent/60 bg-accent/20 text-white"
                : "border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white"
            }`}
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </nav>

      {/* ── mobile scrim behind menu (portaled to body) ── */}
      {typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.button
                aria-label="Close menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden"
              />
            )}
          </AnimatePresence>,
          document.body
        )}

      {/* ── mobile menu — floating glass card ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card mx-auto mt-2 max-w-5xl overflow-hidden rounded-[28px] lg:hidden"
          >
            <ul className="space-y-1 p-3">
              {links.map((l, i) => {
                const id = l.href.replace("#", "");
                const isActive = active === id && id !== "";
                return (
                  <motion.li
                    key={`${l.label}-${i}`}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={anchor(l.href)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-accent/15 text-white"
                          : "text-zinc-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {l.label}
                      {isActive && (
                        <span className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(37,99,235,0.9)]" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
              <li className="pt-1">
                <a
                  href={anchor("#contact")}
                  onClick={() => setOpen(false)}
                  className="glossy-accent flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white"
                >
                  Contact <ArrowUpRight className="size-4" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
