"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/navigation";
import { ASSETS } from "@/lib/assets";
import { BrandImage } from "@/components/ui/BrandImage";
import clsx from "clsx";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.documentElement.classList.add("menu-open");
    else document.documentElement.classList.remove("menu-open");
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          scrolled || open
            ? "border-b border-white/5 bg-ink/80 py-3 backdrop-blur-2xl"
            : "bg-transparent py-5"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="#hero" className="relative z-[70]" onClick={close}>
            <Image
              src={ASSETS.logo}
              alt="Indri"
              width={120}
              height={40}
              className="h-8 w-auto object-contain md:h-9"
              priority
            />
          </Link>

          <div className="flex items-center gap-4">
            <a
              href="#diwali"
              className="hidden text-[10px] uppercase tracking-[0.2em] text-gold/80 transition hover:text-gold sm:inline"
            >
              Discover
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition hover:border-gold/40"
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-5 flex-col items-end gap-1.5">
                <span
                  className={clsx(
                    "h-px w-5 bg-white transition-all duration-300",
                    open && "w-4 translate-y-[5px] rotate-45"
                  )}
                />
                <span
                  className={clsx(
                    "h-px w-3 bg-gold transition-all duration-300",
                    open && "w-5 opacity-0"
                  )}
                />
                <span
                  className={clsx(
                    "h-px w-5 bg-white transition-all duration-300",
                    open && "w-4 -translate-y-[5px] -rotate-45"
                  )}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-ink"
            data-lenis-prevent
          >
            <div className="grid h-full lg:grid-cols-[42%_58%]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative hidden overflow-hidden lg:block"
              >
                <BrandImage
                  asset="menuVisual"
                  alt=""
                  fill
                  fit="cover"
                  position="center 40%"
                  className="scale-105"
                  sizes="42vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink" />
                <div className="absolute bottom-12 left-10">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-gold">
                    Indri
                  </p>
                  <p className="font-display mt-2 text-3xl text-white">
                    Single Malt
                    <br />
                    Indian Whisky
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex h-full flex-col overflow-y-auto overscroll-contain px-6 pb-10 pt-24 lg:px-14 lg:pt-28"
              >
                <nav className="flex-1">
                  <ul className="space-y-1">
                    {NAV_LINKS.map((link, i) => (
                      <li key={link.href}>
                        {"children" in link && link.children ? (
                          <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.05 + i * 0.03 }}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setExpanded(
                                  expanded === link.href ? null : link.href
                                )
                              }
                              className="group flex w-full items-baseline gap-4 border-b border-white/5 py-4 text-left"
                            >
                              <span className="text-[10px] text-gold/50">
                                {link.num}
                              </span>
                              <span className="font-display flex-1 text-lg text-white transition group-hover:text-gold md:text-xl">
                                {link.label}
                              </span>
                              <span className="text-gold/60">
                                {expanded === link.href ? "−" : "+"}
                              </span>
                            </button>
                            <AnimatePresence>
                              {expanded === link.href && (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden pl-8"
                                >
                                  {link.children.map((child) => (
                                    <li key={child.label}>
                                      <Link
                                        href={child.href}
                                        onClick={close}
                                        className="block py-2.5 text-xs text-white/45 transition hover:text-gold"
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </motion.div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.05 + i * 0.03 }}
                          >
                            <Link
                              href={link.href}
                              onClick={close}
                              className="group flex items-baseline gap-4 border-b border-white/5 py-4"
                            >
                              <span className="text-[10px] text-gold/50">
                                {link.num}
                              </span>
                              <span className="font-display text-lg text-white transition group-hover:translate-x-2 group-hover:text-gold md:text-xl">
                                {link.label}
                              </span>
                            </Link>
                          </motion.div>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-10 flex flex-wrap gap-4 border-t border-white/10 pt-8 text-[10px] uppercase tracking-[0.2em] text-white/35">
                  <Link href="/stores" onClick={close} className="hover:text-gold">
                    Store Locator
                  </Link>
                  <Link href="/contact" onClick={close} className="hover:text-gold">
                    Contact
                  </Link>
                  <a
                    href="https://www.instagram.com/indriwhisky/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold"
                  >
                    Instagram
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
