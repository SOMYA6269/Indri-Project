"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { COMPANY, SOCIAL } from "@/lib/indri-content";

export function Contact() {
  return (
    <section id="contact" className="py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Contact</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-6xl">
            Experience Indri.
          </h2>
          <p className="mt-4 max-w-xl text-white/45">
            For trade, media, and partnership enquiries — or to locate Indri near
            you — reach out below. Must be of legal drinking age in your region.
          </p>
        </Reveal>
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mt-16 grid gap-6 md:grid-cols-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="text"
            placeholder="Name"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none transition focus:border-gold/50"
          />
          <input
            type="email"
            placeholder="Email"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none transition focus:border-gold/50"
          />
          <input
            type="text"
            placeholder="Subject — Trade / Media / General"
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none transition focus:border-gold/50 md:col-span-2"
          />
          <textarea
            placeholder="Your message…"
            rows={5}
            className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none transition focus:border-gold/50 md:col-span-2"
          />
          <button
            type="submit"
            className="rounded-full bg-gold px-10 py-4 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-gold-light md:col-span-2 md:w-fit"
          >
            Send enquiry
          </button>
        </motion.form>
        <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/40">
          <Link href="/stores" className="hover:text-gold">
            Store locator
          </Link>
          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold"
          >
            Instagram
          </a>
          <span>{COMPANY.location}</span>
        </div>
      </div>
    </section>
  );
}
