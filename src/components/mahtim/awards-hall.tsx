"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, ArrowUpRight } from "@phosphor-icons/react";
import { AnimatedCounter, KineticHeadline, MAHTIM_EASE } from "./motion-primitives";

const EASE = MAHTIM_EASE;

export function MahtimAwardsHall() {
  const [awardFilter, setAwardFilter] = useState<"all" | "wins" | "noms">("all");
  const [selectedNewsIdx, setSelectedNewsIdx] = useState<number | null>(null);

  const achievements = [
    {
      status: "Awarded",
      group: "wins",
      title: "Best Singer (Jury)",
      event: "Bangladesh Achievers' Award 2026",
      year: "2026",
    },
    {
      status: "Awarded",
      group: "wins",
      title: "Best Singer",
      event: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2025",
      year: "2025",
    },
    {
      status: "Awarded",
      group: "wins",
      title: "Best Singer",
      event: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2024",
      year: "2024",
    },
    {
      status: "Nominated",
      group: "noms",
      title: "Best Playback Singer Category",
      event: "Filmfare Awards 2024",
      year: "2024",
    },
    {
      status: "Awarded",
      group: "wins",
      title: "Best Singer",
      event: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2023",
      year: "2023",
    },
    {
      status: "Nominated",
      group: "noms",
      title: "Best Playback Singer Category",
      event: "Filmfare Awards 2022",
      year: "2022",
    },
    {
      status: "Recognition",
      group: "noms",
      title: "Asian Fair Awards 2020",
      event: "Asian Fair Awards",
      year: "2020",
    },
    {
      status: "Recognition",
      group: "noms",
      title: "Bangladesh Association of Florida, USA",
      event: "International Diaspora Cultural Honor",
      year: "USA",
    },
  ];

  const newsDispatches = [
    {
      category: "Digital Debut",
      headline: "Mahtim Inc. Ltd. Launches Flagship Digital Hub",
      summary:
        "Unifying eight years of performing arts, raw melodies, and B2B media production into one gateway.",
      body: "Prepared under Founder & CEO Mahtim Shakib Rahman, Creative Director Sheikh Sarwar Hussaini Shoikot, and Admin / PS to CEO Mehedi Hasan Munshi, the flagship experience routes visitors straight to @MahtimOfficial, @MahtimOntheMic, Spotify, and B2B briefs at contact@mahtiminc.com.",
    },
    {
      category: "Awards Dispatch",
      headline: "Best Singer (Jury) at Bangladesh Achievers' Award 2026",
      summary:
        "Following the 2023–2025 Blender's Choice–Daily Star OTT Best Singer hat-trick, Mahtim Shakib wins the 2026 Jury title.",
      body: "Marking a milestone year alongside the incorporation of Mahtim Inc. Ltd., the Jury Best Singer honor reflects eight years of consistency across digital soundtracks, original compositions, and live stage craft.",
    },
    {
      category: "Production Intake",
      headline: "Full-Cycle Production, Distribution & Promotion Open for 2026",
      summary:
        "Brands, OTT platforms, and film houses can now route audio-visual commissions straight to the studio desk.",
      body: "Operating across both B2C live performing arts and B2B production & promotion, the company ensures unified creative direction and discreet execution under strict client confidentiality.",
    },
  ];

  const visibleAwards =
    awardFilter === "all"
      ? achievements
      : achievements.filter((a) => a.group === awardFilter);

  return (
    <section id="awards" className="bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7">
      <div className="max-w-[1384px] mx-auto space-y-24">
        {/* 1. Asymmetric Awards Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <KineticHeadline
              as="h2"
              text="Eight recognitions across stage, OTT & cinema"
              className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
            />

            <div className="rounded-[20px] bg-[#141312] text-white p-7 sm:p-8 border border-white/10 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#D91B1B] flex items-center justify-center shrink-0">
                  <Trophy weight="regular" className="w-5 h-5 text-white" />
                </span>
                <span className="text-[14px] font-medium text-white/85">
                  Verified Honours
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-white/10">
                <div>
                  <div className="ac-display text-[28px] sm:text-[32px] font-medium text-[#D91B1B] tabular-nums">
                    <AnimatedCounter to={4} />
                  </div>
                  <div className="text-[12px] text-white/75 mt-0.5">Best Singer</div>
                </div>
                <div>
                  <div className="ac-display text-[28px] sm:text-[32px] font-medium text-white tabular-nums">
                    <AnimatedCounter to={2} />
                  </div>
                  <div className="text-[12px] text-white/75 mt-0.5">Filmfare</div>
                </div>
                <div>
                  <div className="ac-display text-[28px] sm:text-[32px] font-medium text-white tabular-nums">
                    <AnimatedCounter to={2} />
                  </div>
                  <div className="text-[12px] text-white/75 mt-0.5">Global honors</div>
                </div>
              </div>

              <p className="text-[14px] text-white/75 leading-[1.55]">
                From a three-year Daily Star OTT Best Singer streak to the 2026 Jury title and two Filmfare playback nominations.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#FAF8F6] border border-[#E6E2DC]">
              {(
                [
                  { id: "all", label: "All (8)" },
                  { id: "wins", label: "Best Singer (4)" },
                  { id: "noms", label: "Filmfare & Global (4)" },
                ] as const
              ).map((tab) => {
                const active = awardFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAwardFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                      active ? "bg-[#D91B1B] text-white" : "text-[#52525B] hover:text-[#090A0F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#ededed] border-y border-[#ededed]">
            {visibleAwards.map((item, idx) => (
              <motion.div
                key={`${item.title}-${item.year}`}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.03, ease: EASE }}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start sm:items-center gap-6">
                  <span className="ac-mono text-[13px] text-[#D91B1B] font-medium w-14 shrink-0 tabular-nums">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#090A0F]">{item.title}</h3>
                    <p className="text-[14px] text-[#52525B] mt-0.5">{item.event}</p>
                  </div>
                </div>

                <span
                  className={`self-start sm:self-center text-[13px] font-medium shrink-0 ${
                    item.status === "Awarded" ? "text-[#D91B1B]" : "text-[#484a61]"
                  }`}
                >
                  {item.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. PayPal Layered Tonal Plate × Paddle Editorial Cards for News & Dispatches */}
        <div
          id="news"
          className="rounded-[24px] bg-[#FAF8F6] border border-[#E6E2DC] p-7 sm:p-10 lg:p-12 space-y-10 overflow-hidden"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              {/* Permanent Sindoor Red Block Highlight with After-Effects Wipe */}
              <h3 className="ac-display text-[32px] sm:text-[40px] font-medium leading-[1.15]">
                <span className="relative inline-block px-3.5 py-1 overflow-hidden align-middle">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="absolute inset-0 bg-[#D91B1B]"
                  />
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
                    className="relative z-10 text-white"
                  >
                    News &amp; Dispatches
                  </motion.span>
                </span>
              </h3>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
                className="text-[16px] text-[#52525B]"
              >
                Official studio dispatches, honors, and production updates from Mahtim Inc. Ltd.
              </motion.p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {newsDispatches.map((post, idx) => (
              <motion.article
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -4 }}
                className="group relative rounded-[20px] bg-white border border-[#E6E2DC] hover:border-[#D0C9C0] p-7 sm:p-8 shadow-[0_8px_24px_rgba(9,10,15,0.04)] hover:shadow-[0_18px_40px_rgba(9,10,15,0.08)] flex flex-col justify-between gap-6 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <motion.span
                      initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                      whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                      viewport={{ once: false, amount: 0.35 }}
                      transition={{ duration: 0.45, delay: 0.06 + idx * 0.07, ease: EASE }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#D91B1B]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D91B1B]" />
                      <span>{post.category}</span>
                    </motion.span>
                    <span className="ac-mono text-[11px] text-[#9CA3AF]">0{idx + 1}</span>
                  </div>

                  {/* Word-by-word After-Effects masked text animation */}
                  <motion.h4
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.3 }}
                    variants={{
                      hidden: {},
                      visible: {
                        transition: {
                          staggerChildren: 0.032,
                          delayChildren: 0.08 + idx * 0.07,
                        },
                      },
                    }}
                    className="ac-display text-[20px] font-medium text-[#090A0F] group-hover:text-[#D91B1B] transition-colors leading-[1.3]"
                  >
                    {post.headline.split(" ").map((word, wIdx) => (
                      <span
                        key={wIdx}
                        className="inline-block overflow-hidden align-bottom mr-[0.25em] last:mr-0"
                      >
                        <motion.span
                          className="inline-block"
                          variants={{
                            hidden: { y: "110%", opacity: 0, filter: "blur(4px)" },
                            visible: {
                              y: "0%",
                              opacity: 1,
                              filter: "blur(0px)",
                              transition: { duration: 0.48, ease: EASE },
                            },
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </motion.h4>

                  <motion.p
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: 0.22 + idx * 0.07, ease: EASE }}
                    className="text-[14px] text-[#484a61] leading-[1.6]"
                  >
                    {post.summary}
                  </motion.p>
                </div>

                <div className="pt-4 border-t border-[#E6E2DC]">
                  <button
                    type="button"
                    onClick={() => setSelectedNewsIdx(idx)}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#090A0F] hover:text-[#D91B1B] transition-colors"
                  >
                    <span>Read dispatch</span>
                    <ArrowUpRight
                      weight="bold"
                      className="w-4 h-4 text-[#D91B1B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedNewsIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="max-w-lg w-full rounded-[16px] bg-white border border-[#E6E2DC] p-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="ac-mono text-[12px] text-[#D91B1B]">
                  {newsDispatches[selectedNewsIdx].category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNewsIdx(null)}
                  aria-label="Close dispatch"
                  className="p-1.5 rounded-full hover:bg-[#FAF8F6] text-[#090A0F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="ac-display text-[22px] font-medium text-[#090A0F]">
                {newsDispatches[selectedNewsIdx].headline}
              </h4>
              <p className="text-[15px] text-[#52525B] leading-[1.6]">
                {newsDispatches[selectedNewsIdx].body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
