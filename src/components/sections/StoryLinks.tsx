"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";

const LINK_CARDS = [
  {
    title: "Our Story",
    copy: "Origins, terroir, and the Indri philosophy.",
    href: "/#our-story",
    asset: "ourStory" as const,
  },
  {
    title: "Articles",
    copy: "Press coverage, awards, and brand milestones.",
    href: "/media",
    asset: "articles" as const,
  },
  {
    title: "Store Locator",
    copy: "Find Indri across India and worldwide markets.",
    href: "/stores",
    asset: "storeHeroAlt" as const,
  },
];

export function StoryLinks() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-ink-elevated to-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Discover More</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Explore Indri beyond the bottle.
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            From heritage stories to press highlights and store access, continue your journey with Indri.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {LINK_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.05 * idx}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
              >
                <div className="relative aspect-[4/3]">
                  <BrandImage
                    asset={card.asset}
                    alt={card.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    {card.title}
                  </p>
                  <p className="mt-3 text-sm text-white/60">{card.copy}</p>
                  <Link
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/70 transition group-hover:text-gold"
                  >
                    Read more
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
