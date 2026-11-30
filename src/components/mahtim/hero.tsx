"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Play } from "@phosphor-icons/react";
import {
  KineticHeadline,
  WritingImageTitle,
  MAHTIM_EASE,
  RevealBlock,
} from "./motion-primitives";

export function MahtimHero() {
  const [audienceMode, setAudienceMode] = useState<"b2c" | "b2b">("b2c");
  const heroVisualRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: visualScroll } = useScroll({
    target: heroVisualRef,
    offset: ["start 90%", "center 42%"],
  });
  const smoothVisual = useSpring(visualScroll, { stiffness: 100, damping: 24 });
  const frameScale = useTransform(smoothVisual, [0, 1], [0.9, 1]);
  const frameRadius = useTransform(smoothVisual, [0, 1], [24, 16]);
  const innerImgScale = useTransform(smoothVisual, [0, 1], [1.1, 1.0]);

  const active =
    audienceMode === "b2c"
      ? {
          h1Line1: "The creative studio for",
          h1Line2: "uncharted territories",
          sub: "Eight years and counting—written in late nights, raw melodies, and quiet obsession for listeners and live stages worldwide.",
          primaryLabel: "Explore Portfolio",
          primaryHref: "/portfolio",
          secondaryLabel: "Meet the Team",
          secondaryHref: "/team",
        }
      : {
          h1Line1: "Audio & visual craft for",
          h1Line2: "cinema and global brands",
          sub: "End-to-end performing arts, playback vocals, visual direction, distribution, and promotion built for B2B partners.",
          primaryLabel: "Create Magic",
          primaryHref: "/contact",
          secondaryLabel: "Explore Services",
          secondaryHref: "/services",
        };

  return (
    <section id="top" className="bg-white text-[#090A0F] pt-14 pb-20 lg:pt-20 lg:pb-24 px-6 sm:px-7">
      <div className="max-w-[1384px] mx-auto flex flex-col items-center gap-12">
        <div className="max-w-[820px] mx-auto text-center flex flex-col items-center gap-6">
          {/* PayPal Segmented Control */}
          <RevealBlock immediate delay={0}>
            <div className="inline-flex items-center p-1 rounded-full bg-[#f6f7f9] border border-[#dfe4ea]">
              {(
                [
                  { id: "b2c", label: "For Listeners (B2C)" },
                  { id: "b2b", label: "For Brands & Studios (B2B)" },
                ] as const
              ).map((tab) => {
                const isActive = audienceMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAudienceMode(tab.id)}
                    className={`relative px-5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                      isActive ? "text-white" : "text-[#484a61] hover:text-[#090A0F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pp-hero-tab"
                        transition={{ type: "spring", stiffness: 340, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#D91B1B]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </RevealBlock>

          <AnimatePresence mode="wait">
            <motion.div
              key={audienceMode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: MAHTIM_EASE }}
              className="flex flex-col items-center gap-6"
            >
              <KineticHeadline
                as="h1"
                immediate
                text={active.h1Line1}
                accentText={active.h1Line2}
                className="text-[40px] sm:text-[48px] lg:text-[64px] font-medium leading-[1.1] text-[#090A0F] text-center"
              />

              <p className="text-[17px] sm:text-[18px] text-[#484a61] leading-[1.5] max-w-[580px]">
                {active.sub}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link
                  href={active.primaryHref}
                  className="inline-flex items-center justify-center h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
                >
                  {active.primaryLabel}
                </Link>

                <Link
                  href={active.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full bg-white border border-[#dfe4ea] hover:bg-[#f6f7f9] text-[#090A0F] text-[14px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
                >
                  <Play weight="fill" className="w-3.5 h-3.5 text-[#D91B1B]" />
                  <span>{active.secondaryLabel}</span>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean Uncluttered Hero Microphone Photography (Corner Badge Removed) */}
        <div ref={heroVisualRef} className="w-full">
          <motion.div
            style={{ scale: frameScale, borderRadius: frameRadius }}
            className="relative w-full aspect-[16/10] overflow-hidden border border-[#dfe4ea] bg-[#090A0F] shadow-[0_20px_56px_rgba(9,10,15,0.1)]"
          >
            <motion.div style={{ scale: innerImgScale }} className="absolute inset-0">
              <Image
                src="/images/hero-studio-mic.jpg"
                alt="Mahtim Inc. Ltd. recording studio microphone illuminated by Sindoor red light"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1384px) 100vw, 1384px"
              />
            </motion.div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(9,10,15,0.56) 0%, rgba(9,10,15,0.22) 65%, rgba(9,10,15,0.46) 100%)",
              }}
            />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <WritingImageTitle
                key={audienceMode}
                eyebrow={audienceMode === "b2c" ? "Mahtim Inc. Ltd." : "Enterprise & Media Studio"}
                phrases={
                  audienceMode === "b2c"
                    ? ["Magic, in the Making", "Performing Arts & Digital Craft"]
                    : ["Production · Distribution · Promotion", "For Brands, OTT & Cinema"]
                }
                sizeClass="text-[34px] sm:text-[52px] lg:text-[64px]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
