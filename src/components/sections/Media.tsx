"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ASSETS } from "@/lib/assets";
import { MEDIA_ARTICLES } from "@/lib/indri-content";

export function Media() {
  return (
    <section id="media" className="border-y border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel>Media & Press</SectionLabel>
            <h2 className="font-display mt-6 text-3xl text-white md:text-4xl">
              Stories from the world of Indri.
            </h2>
            <div className="relative mt-10 aspect-video overflow-hidden rounded-2xl">
              <Image
                src={ASSETS.articles}
                alt="Indri in the press"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </Reveal>
          <div className="space-y-4">
            {MEDIA_ARTICLES.map((article, i) => (
              <Reveal key={article.title} delay={i * 0.06}>
                <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-gold/25">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-gold/80">
                    {article.date}
                  </p>
                  <h3 className="font-display mt-2 text-xl text-white">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/45">
                    {article.excerpt}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
