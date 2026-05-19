"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, Variants } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ASSETS } from "@/lib/assets";
import { SAMPLE_STORES, STORE_STATES, INTERNATIONAL_STORES } from "@/lib/navigation";

export function StoreLocator() {
  const [tab, setTab] = useState<"domestic" | "international">("domestic");
  const [state, setState] = useState("");
  const [stateQuery, setStateQuery] = useState("");
  const [stateOpen, setStateOpen] = useState(false);
  const [city, setCity] = useState("");

  const normalizedState = stateQuery.trim().toLowerCase();

  const stateMatches = useMemo(() => {
    if (!normalizedState) return STORE_STATES;
    return STORE_STATES.filter((s) => s.toLowerCase().includes(normalizedState));
  }, [normalizedState]);

  const activeState = useMemo(() => {
    return STORE_STATES.includes(state as (typeof STORE_STATES)[number])
      ? state
      : "";
  }, [state]);

  const cities = useMemo(() => {
    if (!activeState) return [];
    return [
      ...new Set(
        SAMPLE_STORES.filter((s) => s.state === activeState).map((s) => s.city)
      ),
    ];
  }, [activeState]);

  const domesticResults = useMemo(() => {
    return SAMPLE_STORES.filter((s) => {
      if (activeState && s.state !== activeState) return false;
      if (city && s.city !== city) return false;
      return true;
    });
  }, [activeState, city]);

  const intlCountries = useMemo(() => {
    return [...new Set(INTERNATIONAL_STORES.map((s) => s.country))];
  }, []);

  const intlCities = useMemo(() => {
    return [...new Set(INTERNATIONAL_STORES.map((s) => s.city))];
  }, []);

  const intlResults = useMemo(() => {
    return INTERNATIONAL_STORES;
  }, []);

  const results = tab === "domestic" ? domesticResults : intlResults;
  const totalStores = SAMPLE_STORES.length + INTERNATIONAL_STORES.length;

  const storeTypeInitials: Record<string, string> = {
    "Distillery": "DIST",
    "Retail": "RTL",
    "Hospitality": "HOSP",
    "Travel Retail": "TRAVEL",
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  return (
    <section id="stores" className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-ink to-ink-elevated">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <SectionLabel>Store Locator</SectionLabel>
          <h2 className="font-display mt-6 text-4xl text-white md:text-5xl">
            Find Indri near you.
          </h2>
          <p className="mt-4 max-w-2xl text-white/60">
            Discover our presence across {SAMPLE_STORES.length} domestic outlets and {INTERNATIONAL_STORES.length} international locations. Premium retail, hospitality, and travel destinations await.
          </p>
        </Reveal>

        {/* Stats Card */}
        <Reveal delay={0.08} className="mt-10">
          <div className="grid grid-cols-3 gap-4 rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/10 to-gold/5 p-6 md:p-8">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display text-gold">{totalStores}+</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Global Outlets</p>
            </div>
            <div className="text-center border-l border-r border-gold/20">
              <p className="text-2xl md:text-3xl font-display text-gold">{SAMPLE_STORES.length}</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-2">In India</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-display text-gold">{INTERNATIONAL_STORES.length}</p>
              <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Worldwide</p>
            </div>
          </div>
        </Reveal>

        {/* Hero Image */}
        <Reveal delay={0.12} className="mt-10 overflow-hidden rounded-3xl">
          <div className="relative aspect-[21/9] min-h-[200px] w-full bg-ink-elevated md:min-h-[280px]">
            <Image
              src={ASSETS.storeHero}
              alt="Indri store locator"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
          </div>
        </Reveal>

        {/* Tab Toggle */}
        <Reveal delay={0.14} className="mt-10">
          <div className="flex w-full gap-2 sm:gap-3 rounded-full border border-white/10 bg-white/[0.02] p-1.5 sm:p-2">
            {(["domestic", "international"] as const).map((t) => (
              <motion.button
                key={t}
                type="button"
                onClick={() => {
                  setTab(t);
                  setState("");
                  setCity("");
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.15em] transition-all duration-300 ${
                  tab === t 
                    ? "bg-gradient-to-r from-gold to-gold/80 text-ink shadow-lg shadow-gold/50" 
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                {t === "domestic" ? "Domestic" : "International"}
              </motion.button>
            ))}
          </div>
        </Reveal>

        {/* Search and Results */}
        {tab === "domestic" ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            {/* Filters */}
            <Reveal delay={0.16}>
              <div className="space-y-4 rounded-2xl border border-white/10 bg-gradient-to-br from-white/8 to-white/2 p-6 md:p-8 backdrop-blur-sm">
                <div className="relative">
                  <label htmlFor="state-select" className="text-[9px] uppercase tracking-[0.25em] text-gold font-semibold block mb-3">
                    State
                  </label>
                  <input
                    id="state-select"
                    value={stateQuery}
                    onChange={(e) => {
                      const next = e.target.value;
                      setStateQuery(next);
                      setState("");
                      setCity("");
                      setStateOpen(true);
                    }}
                    onFocus={() => setStateOpen(true)}
                    onBlur={() => setTimeout(() => setStateOpen(false), 150)}
                    placeholder="Start typing (e.g., Madhya Pradesh)"
                    className="w-full rounded-lg border border-white/10 bg-ink/50 px-3 py-2 text-sm text-white outline-none focus:border-gold/60 focus:ring-2 focus:ring-gold/20 transition-all backdrop-blur"
                  />
                  {stateOpen && stateMatches.length > 0 && (
                    <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-ink/95 shadow-lg shadow-black/40">
                      <ul className="max-h-48 overflow-y-auto py-1">
                        {stateMatches.slice(0, 8).map((s) => (
                          <li key={s}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setState(s);
                                setStateQuery(s);
                                setCity("");
                                setStateOpen(false);
                              }}
                              className="flex w-full items-center justify-between px-3 py-2 text-left text-sm text-white/70 hover:bg-white/5 hover:text-gold"
                            >
                              <span>{s}</span>
                              <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                                Select
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div>
                  <label htmlFor="city-select" className="text-[9px] uppercase tracking-[0.25em] text-gold font-semibold block mb-3">
                    City
                  </label>
                  <select
                    id="city-select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={!state}
                    className="w-full rounded-lg border border-white/10 bg-ink/50 px-3 py-2 text-sm text-white outline-none focus:border-gold/60 focus:ring-2 focus:ring-gold/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed backdrop-blur"
                  >
                    <option value="">All Cities</option>
                    {cities.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs text-white/50">
                    Showing {domesticResults.length} outlet{domesticResults.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Results */}
            <Reveal delay={0.18}>
              <motion.ul 
                className="space-y-3 max-h-150 overflow-y-auto pr-2"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {results.length === 0 ? (
                  <li className="rounded-2xl border border-white/10 bg-white/2 p-8 text-center text-white/50">
                    <p className="text-sm">Select a state and city to explore available outlets</p>
                  </li>
                ) : (
                  results.map((store, idx) => (
                    <motion.li
                      key={`${store.city}-${store.name}`}
                      variants={itemVariants}
                      whileHover={{ x: 5 }}
                      className="rounded-2xl border border-white/10 bg-linear-to-br from-white/8 to-white/2 p-5 transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/10 cursor-pointer group backdrop-blur-sm"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold group-hover:text-gold/80 transition">
                            {storeTypeInitials[store.type] || 'LOC'} • {store.type}
                          </p>
                          <p className="mt-2 font-display text-lg text-white group-hover:text-gold transition">
                            {store.name}
                          </p>
                          <p className="mt-1 text-xs text-white/60">
                            {store.city}, {'state' in store ? store.state : store.country}
                          </p>
                          <div className="mt-3 space-y-1 text-xs text-white/50">
                            <p><span className="text-gold">Address:</span> {store.address}</p>
                            <p><span className="text-gold">Phone:</span> {store.phone}</p>
                            <p><span className="text-gold">Hours:</span> {store.hours}</p>
                          </div>
                        </div>
                      </div>
                    </motion.li>
                  ))
                )}
              </motion.ul>
            </Reveal>
          </div>
        ) : (
          /* International Tab */
          <Reveal delay={0.16} className="mt-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {intlResults.map((store) => (
                <motion.div
                  key={`${store.country}-${store.city}-${store.name}`}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-sm transition-all hover:border-gold/40 hover:shadow-lg hover:shadow-gold/10"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                    {store.country}
                  </p>
                  <p className="mt-2 font-display text-lg text-white">
                    {store.name}
                  </p>
                  <p className="mt-1 text-xs text-white/60">
                    {store.city}
                  </p>
                  <div className="mt-3 space-y-1 text-xs text-white/50">
                    <p><span className="text-gold">Address:</span> {store.address}</p>
                    <p><span className="text-gold">Phone:</span> {store.phone}</p>
                    <p><span className="text-gold">Hours:</span> {store.hours}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </Reveal>
        )}

        {/* Call to Action */}
        <Reveal delay={0.22} className="mt-16">
          <div className="rounded-2xl border border-gold/30 bg-gradient-to-r from-gold/10 to-gold/5 p-8 text-center">
            <h3 className="font-display text-2xl text-white">Can't find Indri near you?</h3>
            <p className="mt-2 text-white/60">Get in touch for special orders, corporate gifting, or distributor inquiries.</p>
            <a
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-gold to-gold/80 px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ink font-semibold hover:shadow-lg hover:shadow-gold/50 transition-all"
            >
              Contact Us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
