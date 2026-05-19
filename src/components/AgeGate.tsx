"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ASSETS } from "@/lib/assets";

const STORAGE_KEY = "indri-age-verified";

export function AgeGate({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<"loading" | "pending" | "verified" | "denied">(
    "loading"
  );

  useEffect(() => {
    const verified = sessionStorage.getItem(STORAGE_KEY) === "true";
    setStatus(verified ? "verified" : "pending");
  }, []);

  const accept = () => {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setStatus("verified");
  };

  const deny = () => setStatus("denied");

  if (status === "loading") {
    return <div className="min-h-screen bg-ink" />;
  }

  if (status === "verified") {
    return <>{children}</>;
  }

  if (status === "denied") {
    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/10">
            <span className="text-2xl text-white/30">21+</span>
          </div>
          <h2 className="font-display mt-8 text-3xl text-white">
            You are not old enough to view this content
          </h2>
          <p className="mt-4 text-sm text-white/45">
            Please return when you meet the legal drinking age in your region.
          </p>
          <button
            type="button"
            onClick={() => setStatus("pending")}
            className="mt-10 text-[10px] uppercase tracking-[0.3em] text-gold/70 hover:text-gold"
          >
            Back
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,169,98,0.12),transparent_60%)]" />
      <div className="cinematic-grain opacity-[0.06]" aria-hidden />

      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center px-6 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg"
        >
          <Image
            src={ASSETS.logo}
            alt="Indri"
            width={160}
            height={56}
            className="mx-auto h-12 w-auto object-contain md:h-14"
            priority
          />
          <p className="mt-10 text-[10px] uppercase tracking-[0.45em] text-gold/80">
            Welcome
          </p>
          <h1 className="font-display mt-6 text-3xl leading-tight text-white md:text-4xl">
            Are you of legal drinking age in your territory?
          </h1>
          <p className="mt-4 text-sm text-white/40">
            You must be of legal age to enter this experience.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={accept}
              className="rounded-full bg-gold px-12 py-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-ink transition hover:bg-gold-light"
            >
              Yes, I am
            </button>
            <button
              type="button"
              onClick={deny}
              className="rounded-full border border-white/15 px-12 py-4 text-[11px] uppercase tracking-[0.25em] text-white/60 transition hover:border-white/30 hover:text-white"
            >
              No
            </button>
          </div>
        </motion.div>
        <p className="absolute bottom-8 max-w-xs text-[10px] leading-relaxed text-white/25">
          Enjoy responsibly. Indri advocates responsible drinking.
        </p>
      </div>
    </div>
  );
}
