"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/assets";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 12 },
    },
  };

  return (
    <section id="gallery" className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-ink-elevated to-ink">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <SectionLabel>Gallery</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Visual Heritage
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            Explore the artistry, craftsmanship, and heritage of Indri through our curated collection. Each image tells a story of premium single malt tradition.
          </p>
        </Reveal>

        {/* Masonry Grid */}
        <Reveal delay={0.1} className="mt-16">
          <motion.div 
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 auto-rows-max"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {GALLERY_IMAGES.map((img, idx) => (
              <motion.div
                key={img}
                variants={itemVariants}
                layoutId={`gallery-item-${idx}`}
                onClick={() => setSelectedIdx(idx)}
                className="group relative overflow-hidden rounded-3xl cursor-pointer"
                style={{
                  gridRow: idx === 0 ? "span 2" : "span 1",
                }}
              >
                <div className="relative w-full h-full">
                  <div
                    className={
                      idx === 0
                        ? "relative aspect-[3/4] sm:aspect-[2/3]"
                        : "relative aspect-square"
                    }
                  >
                    <Image
                      src={img}
                      alt={`Gallery image ${idx + 1}`}
                      fill
                      quality={100}
                      className="object-cover object-center transition duration-500 group-hover:scale-110 brightness-95 group-hover:brightness-110"
                      sizes={idx === 0 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                    />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                    <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
                      View
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedIdx !== null && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
                onClick={() => setSelectedIdx(null)}
              />
              <motion.div
                layoutId={`gallery-item-${selectedIdx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
              >
                <div className="relative w-full max-w-4xl">
                  <div className="relative h-[70vh] sm:h-[80vh]">
                    <Image
                      src={GALLERY_IMAGES[selectedIdx]}
                      alt={`Gallery image ${selectedIdx + 1}`}
                      fill
                      quality={100}
                      className="object-contain object-center rounded-2xl"
                      sizes="100vw"
                    />
                  </div>
                  {/* Close Button */}
                  <motion.button
                    type="button"
                    onClick={() => setSelectedIdx(null)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute -top-10 sm:-top-12 right-0 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/80 hover:border-gold/40 hover:bg-white/10 hover:text-gold transition"
                  >
                    ✕
                  </motion.button>

                  {/* Navigation */}
                  <motion.button
                    type="button"
                    onClick={() => setSelectedIdx((i) => (i! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)}
                    className="absolute left-4 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-16 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-gold/40 hover:text-gold transition"
                  >
                    ←
                  </motion.button>

                  <motion.button
                    type="button"
                    onClick={() => setSelectedIdx((i) => (i! + 1) % GALLERY_IMAGES.length)}
                    className="absolute right-4 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-16 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 hover:border-gold/40 hover:text-gold transition"
                  >
                    →
                  </motion.button>

                  {/* Counter */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs text-white/50">
                    {selectedIdx + 1} / {GALLERY_IMAGES.length}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Stats Section */}
        <Reveal delay={0.15} className="mt-20">
          <div className="grid grid-cols-3 gap-3 sm:gap-4 rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/10 to-gold/5 p-6 md:p-8">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display text-gold">{GALLERY_IMAGES.length}</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/50 mt-2">Images</p>
            </div>
            <div className="text-center border-l border-r border-gold/20">
              <p className="text-2xl md:text-3xl font-display text-gold">2012</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/50 mt-2">Founded</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display text-gold">3</p>
              <p className="text-[9px] sm:text-xs uppercase tracking-widest text-white/50 mt-2">Casks</p>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.2} className="mt-10">
          <motion.div 
            className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.08] to-white/[0.02] p-6 sm:p-8 backdrop-blur-sm"
            whileHover={{ borderColor: "rgba(212, 175, 55, 0.4)" }}
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[9px] uppercase tracking-[0.3em] text-gold font-semibold">
                  Follow Our Work
                </p>
                <p className="mt-2 text-xs sm:text-sm text-white/60">Connect on Instagram for exclusive behind-the-scenes content</p>
              </div>
              <motion.a
                href="https://www.instagram.com/indriwhisky/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="shrink-0 rounded-full bg-gradient-to-r from-gold to-gold/80 px-6 sm:px-8 py-2.5 sm:py-3 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-ink font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all whitespace-nowrap"
              >
                Follow
              </motion.a>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
