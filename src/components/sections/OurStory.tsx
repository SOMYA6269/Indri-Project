"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ASSETS } from "@/lib/assets";
import { OUR_STORY } from "@/lib/indri-content";

export function OurStory() {
  return (
    <section id="our-story" className="border-t border-white/5 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
              {OUR_STORY.headline}
            </h2>
            {OUR_STORY.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-white/50">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-ink-elevated lg:aspect-[5/4]">
              <Image
                src={ASSETS.ourStory}
                alt="Indri our story"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
