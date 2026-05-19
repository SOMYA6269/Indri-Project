"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GALLERY_IMAGES } from "@/lib/assets";
import { SOCIAL } from "@/lib/indri-content";

const SOCIAL_IMAGES = GALLERY_IMAGES.slice(0, 3);

export function SocialFeed() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-ink to-ink-elevated">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Connect</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Connect with us on Instagram.
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            Highlights from the distillery, expressions, and craftsmanship moments.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SOCIAL_IMAGES.map((img, idx) => (
            <Reveal key={img} delay={0.05 * idx}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10"
              >
                <div className="relative aspect-square">
                  <Image
                    src={img}
                    alt={`Indri social highlight ${idx + 1}`}
                    fill
                    quality={90}
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <motion.a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center rounded-full border border-gold/40 bg-gold/10 px-8 py-3 text-[10px] uppercase tracking-[0.3em] text-gold transition hover:bg-gold/20"
          >
            Go to Instagram
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
