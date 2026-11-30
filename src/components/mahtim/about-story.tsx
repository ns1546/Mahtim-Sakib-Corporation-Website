"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "@phosphor-icons/react";
import { AnimatedCounter, KineticHeadline, MAHTIM_EASE } from "./motion-primitives";

const EASE = MAHTIM_EASE;

export function MahtimAboutStory() {
  const [activeStep, setActiveStep] = useState(0);

  const storyStages = [
    {
      step: "1",
      era: "2018 – 2022",
      title: "Raw Melodies & Late Nights",
      detail:
        "Long before formal incorporation, the catalog was forged in late-night vocal sessions, Asian Fair Awards 2020 recognition, and a debut Filmfare Playback Singer nomination in 2022.",
    },
    {
      step: "2",
      era: "2023 – 2025",
      title: "Digital & OTT Hat-Trick",
      detail:
        "Three consecutive Best Singer victories at Blender's Choice–The Daily Star OTT & Digital Content Awards (2023, 2024, 2025), backed by dual YouTube channels and Spotify reach.",
    },
    {
      step: "3",
      era: "2026",
      title: "Mahtim Inc. Ltd. Incorporates",
      detail:
        "Formalizing eight years of quiet obsession into an integrated creative company for Performing Arts, Digital Contents, Audio & Visual Production, Distribution, and Promotion.",
    },
    {
      step: "4",
      era: "Global",
      title: "Uncharted Territories",
      detail:
        "Operating discreetly without public address disclosure while leading listeners and commercial partners into territories no map has ever charted.",
    },
  ];

  const currentStage = storyStages[activeStep];

  return (
    <section id="about" className="relative z-10 bg-white text-[#090A0F] py-24 lg:py-32 px-6 sm:px-7">
      <div className="max-w-[1384px] mx-auto space-y-14">
        {/* Clean Editorial Split (Zero Photo — Pure Typography & Warm PayPal Surface) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="text-[13px] font-medium text-[#D91B1B]">
              About Mahtim Inc. Ltd.
            </div>
            <KineticHeadline
              as="h2"
              text="Eight years and counting, written in quiet obsession"
              className="text-[36px] sm:text-[46px] font-medium leading-[1.1] text-[#090A0F]"
            />
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 h-[44px] px-6 rounded-full bg-[#141312] hover:bg-[#D91B1B] text-white text-[14px] font-medium transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowRight weight="bold" className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center h-[44px] px-6 rounded-full border border-[#dfe4ea] bg-white hover:bg-[#f6f7f9] text-[#090A0F] text-[14px] font-medium transition-colors"
              >
                Work With Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[24px] bg-[#FAF8F6] border border-[#E6E2DC] p-8 sm:p-12 space-y-10">
            <blockquote className="text-[19px] sm:text-[22px] text-[#090A0F] leading-[1.6] font-normal">
              &ldquo;They will tell you Mahtim Inc. Ltd. began in 2026, but the truth is older—eight years and counting, written in late nights, raw melodies, and quiet obsession. Our sole compass is the pursuit of magic, and every story we tell is a doorway built to lead listeners and viewers into territories no map has ever charted.&rdquo;
            </blockquote>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#E6E2DC]">
              <div>
                <div className="ac-display text-[32px] sm:text-[38px] font-medium text-[#D91B1B] tabular-nums">
                  <AnimatedCounter to={8} suffix="+" />
                </div>
                <div className="text-[13px] text-[#484a61] mt-1 leading-[1.4]">
                  Years in the making
                </div>
              </div>
              <div>
                <div className="ac-display text-[32px] sm:text-[38px] font-medium text-[#090A0F] tabular-nums">
                  <AnimatedCounter to={4} suffix="&times;" />
                </div>
                <div className="text-[13px] text-[#484a61] mt-1 leading-[1.4]">
                  Best Singer honors
                </div>
              </div>
              <div>
                <div className="ac-display text-[32px] sm:text-[38px] font-medium text-[#090A0F] tabular-nums">
                  <AnimatedCounter to={2} suffix="&times;" />
                </div>
                <div className="text-[13px] text-[#484a61] mt-1 leading-[1.4]">
                  Filmfare nominations
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PayPal Tonal Split Panels (#FAF8F6 Warm Editorial Surface) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[24px] bg-[#FAF8F6] border border-[#E6E2DC] p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-[#D91B1B]">
                Evolution roadmap (2018 &rarr; 2026)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {storyStages.map((s, idx) => (
                  <button
                    type="button"
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors tabular-nums ${
                      activeStep === idx
                        ? "bg-[#D91B1B] text-white"
                        : "bg-white border border-[#E6E2DC] text-[#484a61] hover:text-[#090A0F]"
                    }`}
                  >
                    {s.era}
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              key={currentStage.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="space-y-2.5"
            >
              <h3 className="ac-display text-[24px] font-medium text-[#090A0F]">
                {currentStage.title}
              </h3>
              <p className="text-[15px] text-[#484a61] leading-[1.65]">{currentStage.detail}</p>
            </motion.div>
          </div>

          <div className="lg:col-span-5 rounded-[24px] bg-[#FAF8F6] border border-[#E6E2DC] p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#090A0F]">
                <ShieldCheck weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                <span>Operating principles</span>
              </div>
              <div className="space-y-4 pt-1">
                <div>
                  <div className="text-[15px] font-semibold text-[#090A0F]">Dual B2C &amp; B2B fluency</div>
                  <p className="text-[13px] text-[#484a61] leading-[1.55] mt-1">
                    Artist-to-audience emotion paired with enterprise production discipline.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E6E2DC]">
                  <div className="text-[15px] font-semibold text-[#090A0F]">Privacy-first discretion</div>
                  <p className="text-[13px] text-[#484a61] leading-[1.55] mt-1">
                    Studio location kept confidential; briefs routed via contact@mahtiminc.com.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
