"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BrandImage } from "@/components/ui/BrandImage";
import { COMPANY, FLAGSHIP } from "@/lib/indri-content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <BrandImage
          asset="hero"
          alt="Indri single malt whisky"
          fill
          priority
          fit="cover"
          position="center 35%"
          className="scale-105 md:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/55 to-ink" />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-36 lg:px-10 lg:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1 }}
          className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold/90"
        >
          Single Malt · Indian Whisky
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-5xl text-[clamp(2.5rem,7.5vw,6rem)] leading-[0.95] tracking-tight text-white"
        >
          {COMPANY.tagline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/55 md:text-lg"
        >
          {FLAGSHIP.name} — {FLAGSHIP.subtitle}. Distilled in the Himalayan
          foothills. {COMPANY.maturation}. Non chill-filtered. No added colour.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <a
            href="#products"
            className="rounded-full bg-gold px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-gold-light"
          >
            Explore Expressions
          </a>
          <a
            href="#awards"
            className="rounded-full border border-white/20 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md transition hover:border-gold/50 hover:text-gold"
          >
            Award Legacy
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          className="h-12 w-px bg-gradient-to-b from-gold/80 to-transparent"
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
