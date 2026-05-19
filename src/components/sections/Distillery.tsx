"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";
import { DISTILLERY, COMPANY } from "@/lib/indri-content";

export function Distillery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  return (
    <section
      id="distillery"
      ref={ref}
      className="relative overflow-hidden py-32 lg:py-40 bg-gradient-to-b from-ink-elevated to-ink"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>{DISTILLERY.headline}</SectionLabel>
          <h2 className="font-display mt-6 max-w-3xl text-4xl text-white md:text-6xl">
            Piccadily Distilleries — India&apos;s malt spirit powerhouse.
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-white/60">{DISTILLERY.copy}</p>
          {COMPANY.history && (
            <p className="mt-4 max-w-2xl text-base text-white/50">{COMPANY.history}</p>
          )}
        </Reveal>

        {/* Stats Grid */}
        <motion.div 
          className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-gold/5 p-6 md:p-8 backdrop-blur-sm"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {DISTILLERY.stats.map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants} className="text-center">
              <p className="text-2xl md:text-4xl font-display text-gold">{stat.value}</p>
              <p className="text-xs uppercase tracking-widest text-white/60 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        style={{ scale, y }}
        className="relative mx-auto mt-16 aspect-[21/9] max-w-7xl overflow-hidden rounded-3xl px-6 lg:px-10"
      >
        <div className="relative min-h-[240px] w-full overflow-hidden rounded-3xl md:min-h-[340px] border border-white/10">
          <BrandImage
            asset="gallery"
            alt="Indri distillery and craftsmanship"
            fill
            fit="cover"
            position="center"
            sizes="1280px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </div>
      </motion.div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:px-10">
        <Reveal>
          <motion.div 
            className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 group"
            whileHover={{ scale: 1.02 }}
          >
            <BrandImage
              asset="mumbai"
              alt="Indri Mumbai retail presence"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent group-hover:from-ink/50 transition-all duration-300" />
          </motion.div>
        </Reveal>
        <Reveal delay={0.1}>
          <motion.div 
            className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 group"
            whileHover={{ scale: 1.02 }}
          >
            <BrandImage
              asset="diwaliAlt"
              alt="Indri Diwali Collector's Edition"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent group-hover:from-ink/50 transition-all duration-300" />
          </motion.div>
        </Reveal>
      </div>

      {/* CTA Section */}
      <Reveal delay={0.2} className="mt-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.08] to-white/[0.02] p-8 text-center backdrop-blur-sm">
            <h3 className="font-display text-2xl text-white">Visit Our Distillery</h3>
            <p className="mt-3 text-white/60">Experience the heritage and craftsmanship of Indri at our visitor centre in Haryana.</p>
            <motion.a
              href="/visitor"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-gold to-gold/80 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ink font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all"
            >
              Learn More
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
