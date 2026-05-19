"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ASSETS } from "@/lib/assets";
import { COMPANY, DISTILLERY, FLAGSHIP } from "@/lib/indri-content";

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionLabel>About Indri</SectionLabel>
            <h2 className="font-display mt-6 text-4xl leading-tight text-white md:text-5xl">
              A journey of excellence from India to the world.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/50">
              {COMPANY.fullName} is distilled in {COMPANY.location}. Crafted from{" "}
              {COMPANY.barley.toLowerCase()}, {FLAGSHIP.name} is matured in three
              woods — ex-bourbon, ex-wine, and PX sherry.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {COMPANY.attributes.map((a) => (
                <li
                  key={a}
                  className="rounded-full border border-white/10 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-white/50"
                >
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-ink-elevated md:min-h-[400px]">
              <Image
                src={ASSETS.indriText}
                alt="Indri Trini three wood"
                fill
                className="object-contain p-6 md:p-10"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {DISTILLERY.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-8">
                <p className="font-display text-4xl text-gold">{s.value}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-white/40">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
