"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";
import { EXPRESSIONS } from "@/lib/indri-content";
import type { AssetKey } from "@/lib/assets";

export function Products() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section id="products" className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Our Expressions</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-6xl">
            Discover INDRI.
          </h2>
          <p className="mt-4 max-w-xl text-white/45">
            Trini, Dru, Diwali Collector&apos;s, Founder&apos;s Reserve, City
            Series, Agneya & more.
          </p>
        </Reveal>
      </div>

      <div ref={containerRef} className="mt-12 md:mt-16">
        <motion.div
          style={{ x }}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide md:gap-6 lg:px-10 lg:overflow-visible"
        >
          {EXPRESSIONS.map((product, i) => (
            <motion.article
              key={product.id}
              onMouseEnter={() => setActive(i)}
              className="group relative h-[min(58vh,520px)] w-[min(88vw,380px)] shrink-0 snap-center overflow-hidden rounded-3xl bg-ink-elevated md:h-[min(65vh,580px)] md:w-[min(42vw,420px)]"
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <BrandImage
                asset={product.imageKey as AssetKey}
                alt={product.name}
                fill
                fit={product.imageFit}
                position="center"
                className="p-3 md:p-5"
                sizes="(max-width: 768px) 88vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                  {product.subtitle}
                </p>
                <h3 className="font-display mt-2 text-2xl text-white md:text-3xl">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-gold/90">
                  {product.highlight}
                </p>
                <motion.p
                  initial={false}
                  animate={{
                    opacity: active === i ? 1 : 0,
                    maxHeight: active === i ? 80 : 0,
                  }}
                  className="mt-3 overflow-hidden text-sm text-white/55"
                >
                  {product.notes}
                </motion.p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
