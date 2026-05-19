"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BrandImage } from "@/components/ui/BrandImage";
import { FLAGSHIP } from "@/lib/indri-content";

gsap.registerPlugin(ScrollTrigger);

export function BottleExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const objectRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const object = objectRef.current;
    const glow = glowRef.current;
    if (!section || !object || !glow) return;

    const ctx = gsap.context(() => {
      gsap.to(object, {
        rotateY: 380,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });
      gsap.fromTo(
        glow,
        { scale: 0.85, opacity: 0.25 },
        {
          scale: 1.15,
          opacity: 0.65,
          scrollTrigger: {
            trigger: section,
            start: "top center",
            end: "bottom center",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const object = objectRef.current;
    if (!section || !object) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      gsap.to(object, {
        rotateX: dy * -16,
        rotateY: dx * 22,
        duration: 0.7,
        ease: "power2.out",
      });
    };

    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative flex min-h-[110vh] items-center overflow-hidden py-32"
    >
      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/20 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <SectionLabel>Immersive Experience</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            {FLAGSHIP.name}
            <br />
            <span className="text-gold">{FLAGSHIP.subtitle}</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-white/45">
            Scroll to rotate the expression. Move your cursor to feel the
            sculptural presence of India&apos;s first triple-cask single malt —
            crafted for connoisseurs and collectors alike.
          </p>
        </Reveal>

        <div
          className="relative flex h-[min(70vh,560px)] items-center justify-center"
          style={{ perspective: "1200px" }}
        >
          <div
            ref={objectRef}
            className="relative h-[26rem] w-44 will-change-transform md:h-[30rem] md:w-52"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-gold/20 ring-1 ring-white/20">
              <BrandImage
                asset="dru"
                alt="Indri expression bottle"
                fill
                className="object-cover"
                sizes="208px"
              />
            </div>
            <div className="absolute -inset-10 -z-10 rounded-full border border-gold/15" />
          </div>
        </div>
      </div>
    </section>
  );
}
