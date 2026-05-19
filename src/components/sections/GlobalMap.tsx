"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";
import { GLOBAL } from "@/lib/indri-content";
import { LOCATIONS } from "@/lib/navigation";

const TYPE_COLOR = {
  distillery: "bg-gold",
  retail: "bg-white",
  export: "bg-amber-400",
};

export function GlobalMap() {
  const [selected, setSelected] = useState(LOCATIONS[0]);

  return (
    <section id="global" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Global Presence</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-6xl">
            {GLOBAL.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-white/45">{GLOBAL.copy}</p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10">
            <BrandImage
              asset="worldMap"
              alt="Indri global presence"
              fill
              className="object-cover opacity-70"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-ink/35" />
            {LOCATIONS.map((loc) => {
              const left = `${((loc.lng + 180) / 360) * 100}%`;
              const top = `${((90 - loc.lat) / 180) * 100}%`;
              return (
                <button
                  key={loc.id}
                  type="button"
                  aria-label={loc.name}
                  onClick={() => setSelected(loc)}
                  onMouseEnter={() => setSelected(loc)}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left, top }}
                >
                  <motion.span
                    className={`block h-3 w-3 rounded-full ${TYPE_COLOR[loc.type]} shadow-lg`}
                    animate={{
                      scale: selected.id === loc.id ? 1.6 : 1,
                    }}
                  />
                </button>
              );
            })}
          </div>

          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-center rounded-3xl border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
              {selected.type}
            </p>
            <h3 className="font-display mt-3 text-2xl text-white">
              {selected.name}
            </h3>
            <p className="mt-4 text-white/50">{selected.blurb}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {GLOBAL.regions.map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/45"
                >
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
