"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { COMPANY, PROCESS_STEPS, TASTING, WOOD_STORY } from "@/lib/indri-content";

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.5", "end 0.3"],
  });

  const walkerProgress = useTransform(scrollYProgress, [0, 1], [0, 100]);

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
      transition: { type: "spring" as const, stiffness: 100, damping: 12 },
    },
  };

  return (
    <section id="process" className="py-32 lg:py-40 bg-gradient-to-b from-ink to-ink-elevated" ref={containerRef}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>The Process</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Expertly crafted with clarity and integrity.
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            We take pride in every stage of production, from terroir and distillation to triple-cask maturation and bottling.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Maturation</p>
              <p className="mt-2 font-display text-2xl text-white">2012+</p>
            </div>
            <div className="text-center border-y border-white/10 py-4 sm:border-y-0 sm:border-x sm:py-0">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Triple Cask</p>
              <p className="mt-2 font-display text-2xl text-white">3 woods</p>
            </div>
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Bottling</p>
              <p className="mt-2 font-display text-2xl text-white">{COMPANY.abv}</p>
            </div>
          </div>
        </Reveal>

        {/* Animated Journey Timeline */}
        <Reveal delay={0.1} className="mt-16">
          <div className="relative">

            {/* Process Steps */}
            <motion.div 
              className="space-y-12 md:space-y-16"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={step.title}
                  variants={itemVariants}
                  className="relative pl-20 md:pl-28"
                >
                  {/* Timeline Dot */}
                  <motion.div
                    className="absolute left-2 top-2 flex h-16 w-16 items-center justify-center rounded-full border-4 border-gold/40 bg-gradient-to-br from-gold/20 to-gold/5"
                    whileInView={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/30">
                      <span className="font-display text-lg font-bold text-gold">{i + 1}</span>
                    </div>
                  </motion.div>

                  {/* Content Card */}
                  <motion.div
                    className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 md:p-8 backdrop-blur-sm transition hover:border-gold/30 hover:shadow-lg hover:shadow-gold/10 group"
                    whileHover={{ x: 10 }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-display text-xl md:text-2xl text-white group-hover:text-gold transition">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/55 group-hover:text-white/70 transition max-w-md">
                          {step.copy}
                        </p>
                      </div>
                      {/* Icon Circle */}
                      <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
                        <span className="text-xl">•</span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Animated Walker */}
            <motion.div
              className="absolute left-[28px] top-8 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold/60 shadow-lg shadow-gold/50 z-10"
              style={{ y: walkerProgress }}
            >
              <span className="text-xl text-ink font-bold">↑</span>
            </motion.div>
          </div>
        </Reveal>

        {/* Wood Story Section */}
        <Reveal delay={0.2} className="mt-32 scroll-mt-28">
          <SectionLabel>Triple-Cask Maturation</SectionLabel>
          <h3 className="font-display mt-4 text-2xl md:text-3xl text-white">
            The Foundation of Complexity
          </h3>
          <p className="mt-2 text-white/60 max-w-2xl">
            Our unique triple-cask approach combines bourbon, wine, and sherry influences, creating a harmonious blend of flavors and aromas.
          </p>

          <motion.div 
            className="mt-10 grid gap-6 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {WOOD_STORY.map((w, idx) => (
              <motion.div
                key={w.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-gold/5 p-6 md:p-8 backdrop-blur-sm transition hover:shadow-lg hover:shadow-gold/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-display text-lg md:text-xl text-gold">{w.title}</h4>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 border border-gold/30">
                    <span className="text-sm font-bold text-gold">{idx + 1}</span>
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">{w.effect}</p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* Tasting Notes Section */}
        <Reveal delay={0.3} className="mt-32 scroll-mt-28" id="tasting">
          <SectionLabel>Sensory Experience</SectionLabel>
          <h3 className="font-display mt-4 text-2xl md:text-3xl text-white">
            A Journey of Senses
          </h3>
          <p className="mt-2 text-white/60 max-w-2xl">
            Discover the sensory dimensions that define Indri Single Malt through each dimension of perception.
          </p>

          <motion.div 
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { label: "Smell", text: TASTING.smell },
              { label: "Taste", text: TASTING.taste },
              { label: "Sight", text: TASTING.sight },
              { label: "Touch", text: TASTING.touch },
              { label: "Sound", text: TASTING.sound },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 md:p-6 backdrop-blur-sm transition hover:border-gold/40 hover:shadow-lg hover:shadow-gold/10"
              >
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-gold font-semibold">
                    {item.label}
                  </p>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-gold/5 text-xs font-bold text-gold">
                    {idx + 1}
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-white/55 hover:text-white/70 transition">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
