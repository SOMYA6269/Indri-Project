"use client";

import { Reveal } from "@/components/ui/Reveal";
import { BrandImage } from "@/components/ui/BrandImage";
import { DIWALI_HERO } from "@/lib/indri-content";

export function DiwaliBanner() {
  return (
    <section
      id="diwali"
      className="relative overflow-hidden border-y border-gold/10 py-20 md:py-28"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">
            {DIWALI_HERO.subline}
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[1.05] text-white md:text-5xl lg:text-6xl">
            The <span className="text-gold">Best Whisky</span> In The World
          </h2>
          <p className="mt-6 text-lg text-white/50">{DIWALI_HERO.award}</p>
          <a
            href="#products"
            className="mt-10 inline-flex rounded-full border border-gold/50 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-gold transition hover:bg-gold/10"
          >
            Know More
          </a>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-ink-elevated lg:max-w-none">
            <BrandImage
              asset="diwaliAlt"
              alt="Diwali Collector's Edition"
              fill
              fit="contain"
              position="center bottom"
              className="p-4 md:p-6"
              sizes="(max-width: 1024px) 90vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
