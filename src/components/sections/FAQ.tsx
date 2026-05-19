"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FAQ_ITEMS } from "@/lib/indri-content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-white/5 py-32 lg:py-40">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Questions, answered.
          </h2>
        </Reveal>
        <ul className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.05}>
              <li className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg text-white md:text-xl">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-gold">
                    {open === i ? "−" : "+"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <p className="border-t border-white/5 px-6 pb-5 pt-2 text-sm leading-relaxed text-white/50">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
