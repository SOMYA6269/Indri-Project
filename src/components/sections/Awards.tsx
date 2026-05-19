"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AWARD_BADGES, awardImagePath } from "@/lib/award-badges";
import { DIWALI_HERO, AWARDS } from "@/lib/indri-content";

export function Awards() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 12 },
    },
  };

  return (
    <section id="awards" className="border-y border-white/5 py-24 md:py-32 lg:py-40 bg-gradient-to-b from-ink to-ink-elevated">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Awards & Recognitions</SectionLabel>
          <h2 className="font-display mt-6 max-w-3xl text-4xl text-white md:text-5xl">
            {DIWALI_HERO.subline}
            <span className="mt-2 block text-gold">{DIWALI_HERO.award}</span>
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            Indri has been recognized globally for its exceptional craftsmanship, earning prestigious accolades at major international competitions.
          </p>
        </Reveal>

        {/* Badges Grid */}
        <motion.div 
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {AWARD_BADGES.map((badge) => (
            <motion.div key={badge.file} variants={itemVariants}>
              <article className="flex flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 transition hover:border-gold/40 hover:shadow-lg hover:shadow-gold/10 backdrop-blur-sm group">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28 group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={awardImagePath(badge.file)}
                    alt={badge.label}
                    fill
                    className="object-contain"
                    sizes="112px"
                  />
                </div>
                <p className="mt-3 text-center text-[10px] leading-snug text-white/50 group-hover:text-white/70 transition">
                  {badge.label}
                </p>
              </article>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Awards List */}
        <Reveal delay={0.3} className="mt-16">
          <div className="space-y-3">
            <h3 className="text-gold text-sm uppercase tracking-widest font-semibold">Key Awards</h3>
            <div className="grid gap-3 md:grid-cols-2">
              {AWARDS.slice(0, 6).map((award, idx) => (
                <motion.div
                  key={`${award.title}-${idx}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="rounded-xl border border-white/10 bg-gradient-to-r from-gold/10 to-gold/5 p-4 backdrop-blur-sm"
                >
                  <p className="text-xs font-semibold text-gold">{award.medal} • {award.event}</p>
                  <p className="text-sm text-white mt-1">{award.title}</p>
                  {award.note && <p className="text-xs text-white/50 mt-1">({award.note})</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
