"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowUpRight, X } from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import {
  AnimatedCounter,
  KineticHeadline,
  MAHTIM_EASE,
  RevealBlock,
} from "../motion-primitives";

export function AwardsPageView() {
  const [filter, setFilter] = useState<"all" | "daily-star" | "filmfare" | "special">("all");
  const [selectedNewsIdx, setSelectedNewsIdx] = useState<number | null>(null);

  const honors = [
    {
      year: "2026",
      group: "special",
      category: "Jury Award",
      title: "Best Singer (Jury)",
      org: "Bangladesh Achievers' Award 2026",
      status: "Awarded",
    },
    {
      year: "2025",
      group: "daily-star",
      category: "OTT & Digital",
      title: "Best Singer",
      org: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2025",
      status: "Awarded",
    },
    {
      year: "2024",
      group: "daily-star",
      category: "OTT & Digital",
      title: "Best Singer",
      org: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2024",
      status: "Awarded",
    },
    {
      year: "2024",
      group: "filmfare",
      category: "Cinema Playback",
      title: "Best Playback Singer Category",
      org: "Filmfare Awards 2024",
      status: "Nominated",
    },
    {
      year: "2023",
      group: "daily-star",
      category: "OTT & Digital",
      title: "Best Singer",
      org: "Blender's Choice–The Daily Star OTT & Digital Content Awards 2023",
      status: "Awarded",
    },
    {
      year: "2022",
      group: "filmfare",
      category: "Cinema Playback",
      title: "Best Playback Singer Category",
      org: "Filmfare Awards 2022",
      status: "Nominated",
    },
    {
      year: "2020",
      group: "special",
      category: "International",
      title: "Asian Fair Awards 2020",
      org: "Asian Fair Awards",
      status: "Recognition",
    },
    {
      year: "USA",
      group: "special",
      category: "Diaspora Honor",
      title: "Bangladesh Association of Florida, USA",
      org: "International Diaspora Cultural Honor",
      status: "Recognition",
    },
  ];

  const dispatches = [
    {
      date: "Digital Flagship",
      tag: "Digital debut",
      title: "Mahtim Inc. Ltd. Launches Flagship Digital Hub",
      excerpt:
        "Unifying eight years of performing arts, raw melodies, and full-cycle B2B media production under one house.",
      body: "Led by Founder & CEO Mahtim Shakib Rahman, Creative Director Sheikh Sarwar Hussaini Shoikot, and Admin / PS to CEO Mehedi Hasan Munshi, the digital hub streamlines access to @MahtimOfficial, @MahtimOntheMic, Spotify, and direct commercial commissions at contact@mahtiminc.com.",
    },
    {
      date: "Jury Recognition",
      tag: "Jury title",
      title: "Best Singer (Jury) at Bangladesh Achievers' Award 2026",
      excerpt:
        "Extending the 2023–2025 Blender's Choice–Daily Star OTT Best Singer hat-trick with the 2026 Jury distinction.",
      body: "Awarded alongside the 2026 incorporation of Mahtim Inc. Ltd., recognizing sustained vocal craft across digital soundtracks, original songwriting, and live festival concerts.",
    },
    {
      date: "Studio Intake",
      tag: "Production intake",
      title: "Audio & Visual Commissions Open for 2026 Partners",
      excerpt:
        "Film studios, OTT platforms, and brands can initiate NDA-protected briefs directly with the executive desk.",
      body: "Services span live performing arts headlining, playback vocals, original scoring, music video storytelling, and multi-platform release distribution—with physical studio coordinates kept confidential.",
    },
  ];

  const visibleHonors =
    filter === "all" ? honors : honors.filter((h) => h.group === filter);

  return (
    <MahtimPageShell>
      {/* 1. Split Editorial Trophy Summary Header */}
      <section className="bg-[#FAF8F6] text-[#090A0F] pt-14 pb-20 lg:pt-20 lg:pb-24 px-6 sm:px-7 border-b border-[#E6E2DC]">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#484a61]">
              <Link href="/" className="hover:text-[#D91B1B] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#D91B1B]">Awards &amp; News</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              text="Eight verified honors across"
              accentText="stage, OTT & cinema"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.1] text-[#090A0F]"
            />

            <p className="text-[18px] text-[#484a61] leading-[1.5] max-w-[600px]">
              Complete chronological archive of national OTT victories, Jury honors, Filmfare nominations, and international diaspora recognitions.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-[#141312] text-white p-8 border border-white/10 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[#D91B1B] flex items-center justify-center">
                  <Trophy weight="regular" className="w-5 h-5 text-white" />
                </span>
                <span className="text-[14px] font-medium text-white/85">
                  Verified Honours
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                <div>
                  <div className="ac-display text-[32px] font-medium text-[#D91B1B] tabular-nums">
                    <AnimatedCounter to={4} />
                  </div>
                  <div className="text-[12px] text-white/75">Best Singer</div>
                </div>
                <div>
                  <div className="ac-display text-[32px] font-medium text-white tabular-nums">
                    <AnimatedCounter to={2} />
                  </div>
                  <div className="text-[12px] text-white/75">Filmfare Nom</div>
                </div>
                <div>
                  <div className="ac-display text-[32px] font-medium text-white tabular-nums">
                    <AnimatedCounter to={2} />
                  </div>
                  <div className="text-[12px] text-white/75">Global Honors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable Full-Width Ledger Matrix */}
      <section className="bg-white py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="ac-display text-[32px] font-medium text-[#090A0F]">
              Complete awards archive
            </h2>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All (8)" },
                  { id: "daily-star", label: "Daily Star OTT (3)" },
                  { id: "filmfare", label: "Filmfare (2)" },
                  { id: "special", label: "Jury & Global (3)" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                    filter === tab.id
                      ? "bg-[#D91B1B] text-white border-[#D91B1B]"
                      : "bg-white text-[#484a61] border-[#dfe4ea] hover:text-[#090A0F]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#ededed] border-y border-[#ededed]">
            {visibleHonors.map((item, idx) => (
              <RevealBlock key={`${item.title}-${item.year}`} delay={idx * 0.03}>
                <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                  <div className="md:col-span-2 ac-mono text-[14px] font-medium text-[#D91B1B] tabular-nums">
                    {item.year}
                  </div>
                  <div className="md:col-span-3 text-[16px] font-semibold text-[#090A0F]">
                    {item.title}
                  </div>
                  <div className="md:col-span-5 text-[14px] text-[#484a61]">
                    {item.org}
                  </div>
                  <div
                    className={`md:col-span-2 md:text-right text-[13px] font-medium ${
                      item.status === "Awarded" ? "text-[#D91B1B]" : "text-[#484a61]"
                    }`}
                  >
                    {item.status}
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Newsroom & Press Dispatches */}
      <section id="news" className="bg-[#f6f7f9] py-24 lg:py-28 px-6 sm:px-7 border-t border-[#ededed]">
        <div className="max-w-[1384px] mx-auto space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <h2 className="ac-display text-[32px] sm:text-[40px] font-medium leading-[1.15]">
                <span className="relative inline-block px-3.5 py-1 bg-[#D91B1B] text-white">
                  Newsroom &amp; Dispatches
                </span>
              </h2>
              <p className="text-[16px] text-[#484a61]">
                Official company announcements, honors, and studio dispatches from Mahtim Inc. Ltd.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead Featured Story (Left 7 cols) */}
            <div className="lg:col-span-7 relative min-h-[420px] rounded-[20px] overflow-hidden bg-[#141312] text-white flex flex-col justify-end group">
              <Image
                src="/images/live-stage.jpg"
                alt={dispatches[0].title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(14,13,12,0.15) 15%, rgba(16,4,4,0.88) 65%, rgba(14,13,12,0.96) 100%)",
                }}
              />
              <div className="relative z-10 p-8 sm:p-10 space-y-4">
                <div className="text-[12px] font-medium text-[#FCEBEB]">
                  {dispatches[0].tag} &middot; {dispatches[0].date}
                </div>
                <h3 className="ac-display text-[28px] sm:text-[32px] font-medium leading-[1.18]">
                  {dispatches[0].title}
                </h3>
                <p className="text-[15px] text-white/80 max-w-[540px] leading-[1.55]">
                  {dispatches[0].excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedNewsIdx(0)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#090A0F] hover:bg-[#FCEBEB] text-[13px] font-medium transition-colors"
                >
                  <span>Read full dispatch</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D91B1B]" />
                </button>
              </div>
            </div>

            {/* Secondary Dispatches Stack (Right 5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {dispatches.slice(1).map((item, idx) => (
                <article
                  key={item.title}
                  className="flex-1 rounded-[20px] bg-white border border-[#ededed] p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-medium text-[#D91B1B]">{item.tag}</span>
                      <span className="ac-mono text-[#484a61]">{item.date}</span>
                    </div>
                    <h3 className="ac-display text-[22px] font-medium text-[#090A0F] leading-[1.25]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#484a61] leading-[1.55]">{item.excerpt}</p>
                  </div>
                  <div className="pt-4 border-t border-[#ededed]">
                    <button
                      type="button"
                      onClick={() => setSelectedNewsIdx(idx + 1)}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#090A0F] hover:text-[#D91B1B] transition-colors"
                    >
                      <span>Read dispatch</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D91B1B]" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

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
              transition={{ duration: 0.2, ease: MAHTIM_EASE }}
              className="max-w-lg w-full rounded-[16px] bg-white border border-[#ededed] p-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="ac-mono text-[12px] text-[#D91B1B]">
                  {dispatches[selectedNewsIdx].tag} &middot; {dispatches[selectedNewsIdx].date}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNewsIdx(null)}
                  aria-label="Close dispatch"
                  className="p-1.5 rounded-full hover:bg-[#f6f7f9] text-[#090A0F]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <h4 className="ac-display text-[22px] font-medium text-[#090A0F]">
                {dispatches[selectedNewsIdx].title}
              </h4>
              <p className="text-[15px] text-[#484a61] leading-[1.6]">
                {dispatches[selectedNewsIdx].body}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MahtimPageShell>
  );
}
