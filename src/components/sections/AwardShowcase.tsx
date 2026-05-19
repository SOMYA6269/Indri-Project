"use client";

import { Reveal } from "@/components/ui/Reveal";
import { PanoramaImage } from "@/components/ui/PanoramaImage";
import { ASSETS } from "@/lib/assets";

export function AwardShowcase() {
  return (
    <section id="award-showcase" className="border-y border-white/5 bg-ink py-12 md:py-16">
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-center text-[10px] uppercase tracking-[0.4em] text-gold/80">
          World Whiskies Awards · India Single Malt Winner
        </p>
        <h2 className="font-display mt-4 text-center text-2xl text-white md:text-3xl">
          Indri Dru — globally recognised craftsmanship
        </h2>
      </Reveal>
      <Reveal delay={0.1} className="mt-10">
        <PanoramaImage
          src={ASSETS.awardBanner}
          alt="Indri Dru — World Whiskies Awards India Single Malt Winner"
          priority
        />
      </Reveal>
    </section>
  );
}
