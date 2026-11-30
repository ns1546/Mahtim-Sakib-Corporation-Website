"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ShieldCheck, ArrowRight } from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import {
  AnimatedCounter,
  KineticHeadline,
  MAHTIM_EASE,
  RevealBlock,
} from "../motion-primitives";

export function AboutPageView() {
  const [eraIdx, setEraIdx] = useState(0);
  const photoRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start 90%", "center 40%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const imgScale = useTransform(smooth, [0, 1], [1.1, 1]);

  const milestones = [
    {
      year: "2018 – 2020",
      title: "Late nights, raw melodies & Asian Fair Awards",
      text: "Long before formal corporate structure, the artistic foundation was shaped in quiet, late-night studio sessions—culminating in early acclaim at the Asian Fair Awards 2020.",
    },
    {
      year: "2022 – 2024",
      title: "Filmfare playback nominations & diaspora stage",
      text: "Earning Best Playback Singer Category nominations at Filmfare Awards in both 2022 and 2024, alongside international cultural honors from the Bangladesh Association of Florida, USA.",
    },
    {
      year: "2023 – 2025",
      title: "Three-year Daily Star OTT Best Singer streak",
      text: "Winning Best Singer three years consecutively (2023, 2024, 2025) at Blender's Choice–The Daily Star OTT & Digital Content Awards across major digital soundtracks.",
    },
    {
      year: "2026",
      title: "Incorporation of Mahtim Inc. Ltd. & Jury Title",
      text: "Winning Best Singer (Jury) at Bangladesh Achievers' Award 2026 and incorporating Mahtim Inc. Ltd. for Performing Arts, Digital Contents, Audio & Visual Production, Distribution, and Promotion ahead of the December 5 flagship launch.",
    },
  ];

  return (
    <MahtimPageShell>
      {/* 1. Dark Paddle Hero */}
      <section className="bg-[#141312] text-white pt-14 pb-20 lg:pt-20 lg:pb-24 px-6 sm:px-7 border-b border-white/10">
        <div className="max-w-[1384px] mx-auto space-y-12">
          <div className="max-w-[780px] space-y-5">
            <div className="flex items-center gap-2 text-[13px] font-medium text-white/70">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#FCEBEB]">About</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              text="Eight years in the making,"
              accentText="incorporated in 2026"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.1] text-white"
            />

            <p className="text-[18px] text-white/75 leading-[1.55] max-w-[640px]">
              Our sole compass is the pursuit of magic, and every story we tell is built to carry audiences and commercial partners into uncharted territory.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {[
              { val: 8, suf: "+", label: "Years of craft" },
              { val: 4, suf: "\u00d7", label: "Best Singer awards" },
              { val: 2, suf: "\u00d7", label: "Filmfare nominations" },
              { val: 5, suf: " Dec", label: "Flagship website launch" },
            ].map((kpi) => (
              <div key={kpi.label}>
                <div className="ac-display text-[32px] sm:text-[40px] font-medium text-[#D91B1B] tabular-nums">
                  <AnimatedCounter to={kpi.val} suffix={kpi.suf} />
                </div>
                <div className="text-[14px] text-white/75 mt-1">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PayPal Editorial Story Split with Scroll-Zoom Studio Photography */}
      <section className="bg-white py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div className="text-[13px] font-medium text-[#D91B1B]">Company Manifesto</div>
            <h2 className="ac-display text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]">
              Magic, in the Making
            </h2>
            <blockquote className="text-[18px] text-[#484a61] leading-[1.65] border-l-2 border-[#D91B1B] pl-6">
              &ldquo;They will tell you Mahtim Inc. Ltd. began in 2026, but the truth is older—eight years and counting, written in late nights, raw melodies, and quiet obsession. Our sole compass is the pursuit of magic, and every story we tell is a doorway built to lead listeners and viewers into territories no map has ever charted.&rdquo;
            </blockquote>
          </div>

          <div ref={photoRef} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden bg-[#090A0F]">
              <motion.div style={{ scale: imgScale }} className="absolute inset-0">
                <Image
                  src="/images/hero-studio-mic.jpg"
                  alt="Condenser microphone in dark studio"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </motion.div>
            </div>
            <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden bg-[#090A0F] mt-8">
              <Image
                src="/images/av-production.jpg"
                alt="Mastering desk and cinema optics"
                fill
                className="object-cover"
                sizes="25vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Chronicle + Confidential Governance */}
      <section className="bg-[#FAF8F6] py-24 lg:py-28 px-6 sm:px-7 border-t border-[#E6E2DC]">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="ac-display text-[32px] font-medium leading-[1.15] text-[#090A0F]">
              Eight-year trajectory (2018 &rarr; 2026)
            </h2>

            <div className="space-y-3">
              {milestones.map((m, idx) => {
                const active = eraIdx === idx;
                return (
                  <button
                    key={m.year}
                    type="button"
                    onClick={() => setEraIdx(idx)}
                    className={`w-full text-left p-6 rounded-[16px] border transition-colors ${
                      active
                        ? "bg-white border-[#D91B1B]"
                        : "bg-white/60 border-[#E6E2DC] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="ac-mono text-[13px] font-medium text-[#D91B1B] tabular-nums">
                        {m.year}
                      </span>
                      <span className="text-[12px] text-[#484a61]">
                        {active ? "Active" : "Inspect"}
                      </span>
                    </div>
                    <h3 className="ac-display text-[20px] font-medium text-[#090A0F] mt-1">
                      {m.title}
                    </h3>
                    {active && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, ease: MAHTIM_EASE }}
                        className="text-[14px] text-[#484a61] leading-[1.55] mt-2"
                      >
                        {m.text}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <RevealBlock>
              <div className="rounded-[20px] bg-white border border-[#E6E2DC] p-8 space-y-6">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#090A0F]">
                  <ShieldCheck weight="regular" className="w-5 h-5 text-[#D91B1B]" />
                  <span>Studio Discretion &amp; Privacy Charter</span>
                </div>
                <p className="text-[15px] text-[#484a61] leading-[1.6]">
                  Mahtim Inc. Ltd. operates discreetly without public physical office or studio address disclosure. All artist bookings, commercial production contracts, and press correspondence are authenticated solely through{" "}
                  <strong className="font-medium text-[#090A0F]">contact@mahtiminc.com</strong> under Executive Admin supervision.
                </p>
                <div className="pt-4 border-t border-[#E6E2DC] flex flex-wrap gap-3">
                  <Link
                    href="/team"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141312] hover:bg-[#D91B1B] text-white text-[13px] font-medium transition-colors"
                  >
                    <span>Meet Leadership</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#dfe4ea] text-[#090A0F] hover:bg-[#f6f7f9] text-[13px] font-medium transition-colors"
                  >
                    <span>Contact Desk</span>
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
    </MahtimPageShell>
  );
}
