"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";
import { VISITOR } from "@/lib/indri-content";

export function VisitorCentre() {
  return (
    <section id="visitor" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-0 overflow-hidden rounded-3xl border border-white/10 lg:grid-cols-2">
          <div className="relative min-h-[280px] lg:min-h-[400px]">
            <BrandImage
              asset="gallery2"
              alt="Indri visitor experience"
              fill
              fit="cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/80" />
          </div>
          <Reveal className="p-8 lg:p-14">
            <SectionLabel>{VISITOR.title}</SectionLabel>
            <h2 className="font-display mt-6 text-3xl text-white md:text-4xl">
              Walk the distillery story.
            </h2>
            <p className="mt-4 leading-relaxed text-white/50">{VISITOR.copy}</p>
            <a
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-gold px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ink"
            >
              {VISITOR.cta}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
