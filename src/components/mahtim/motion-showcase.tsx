"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Play,
  Pause,
  CircleNotch,
  YoutubeLogo,
  SpotifyLogo,
  MicrophoneStage,
  FilmSlate,
  LockSimple,
  PaperPlaneTilt,
  Broadcast,
} from "@phosphor-icons/react";
import { KineticHeadline, MAHTIM_EASE } from "./motion-primitives";

const EASE = MAHTIM_EASE;

export function MahtimMotionShowcase() {
  // Single atomic timeline frame (0..15) eliminates nested state desync & stalls
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(true);

  const activeScene = Math.floor(frame / 4);
  const tick = frame % 4;

  // Crisp 900ms beat cadence (3.6s per scene)
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setFrame((f) => (f + 1) % 16);
    }, 900);
    return () => clearInterval(id);
  }, [playing]);

  const scenes = [
    { id: 0, label: "1 · Live Signals" },
    { id: 1, label: "2 · B2B Pitching" },
    { id: 2, label: "3 · Batch Rollout" },
    { id: 3, label: "4 · Trajectory & Sign-Off" },
  ];

  // Scene 1 data
  const momentumValues = [72, 79, 86, 94];
  const currentMomentum = momentumValues[tick];
  const signalToasts = [
    { delta: "+2026", text: "Best Singer (Jury) · Bangladesh Achievers' Award" },
    { delta: "+3× Win", text: "Daily Star OTT Best Singer (2023–2025)" },
    { delta: "+2× Nom", text: "Filmfare Best Playback Singer (2022 & 2024)" },
    { delta: "+Live", text: "@MahtimOfficial & @MahtimOntheMic active" },
  ];
  const activeToast = signalToasts[tick];
  const targetPct = [68, 78, 88, 96][tick];

  // Scene 2 pitch preview characters
  const pitchMessage =
    "Original playback vocals, live stage rider, and full visual direction scoped for your upcoming campaign and ready for sign-off.";
  const pitchRevealLen =
    tick === 0 ? 34 : tick === 1 ? 74 : pitchMessage.length;

  return (
    <section
      id="motion-studio"
      className="relative z-10 bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7 border-t border-[#ededed]"
    >
      <div className="max-w-[1384px] mx-auto space-y-12">
        {/* Clean Light Header Matching AssetClass Theme */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[640px] space-y-3">
            <div className="text-[13px] font-medium text-[#D91B1B]">
              Studio workflow in motion
            </div>
            <KineticHeadline
              as="h2"
              text="Every release, brief & milestone in live motion"
              className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
            />
            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              UI sequences showing how Mahtim Inc. Ltd. manages performing arts, productions, and global rollouts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start">
            <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#f6f7f9] border border-[#dfe4ea]">
              {scenes.map((sc) => {
                const isActive = activeScene === sc.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setFrame(sc.id * 4)}
                    className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                      isActive ? "text-white" : "text-[#484a61] hover:text-[#090A0F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ac-motion-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#D91B1B]"
                      />
                    )}
                    <span className="relative z-10">{sc.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause motion reel" : "Play motion reel"}
              className="w-10 h-10 rounded-full border border-[#dfe4ea] bg-white hover:bg-[#f6f7f9] flex items-center justify-center text-[#090A0F] transition-colors"
            >
              {playing ? (
                <Pause weight="fill" className="w-4 h-4 text-[#D91B1B]" />
              ) : (
                <Play weight="fill" className="w-4 h-4 text-[#D91B1B]" />
              )}
            </button>
          </div>
        </div>

        {/* Light Signature Stage Container (#f6f7f9) */}
        <div className="rounded-[24px] bg-[#f6f7f9] border border-[#ededed] p-6 sm:p-10 lg:p-12 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {/* SCENE 01: Reach Signal Card + Floating Signal Toasts + Live Channel Pipeline */}
            {activeScene === 0 && (
              <motion.div
                key="scene-0"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Card + Floating Signal Toast */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                    <div className="ac-mono text-[12px] text-[#6B7280]">
                      Verified catalog &middot; Mahtim Shakib
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#f6f7f9] border border-[#dfe4ea] flex items-center justify-center text-[13px] font-semibold text-[#090A0F] shrink-0">
                        MS
                      </div>
                      <div className="min-w-0">
                        <div className="text-[16px] font-semibold text-[#090A0F] truncate">
                          Mahtim Shakib
                        </div>
                        <div className="text-[13px] font-medium text-[#D91B1B] truncate">
                          Magic, in the Making
                        </div>
                      </div>
                    </div>

                    <div className="text-[13px] text-[#484a61] border-t border-[#f0f0f0] pt-3">
                      contact@mahtiminc.com
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#f0f0f0]">
                      <span className="ac-mono text-[12px] text-[#484a61]">
                        Channel index
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                            tick >= 2
                              ? "bg-[#FCEBEB] text-[#D91B1B]"
                              : "bg-[#f6f7f9] text-[#484a61]"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D91B1B]" />
                          {tick >= 2 ? "Peak" : "Rising"}
                        </span>
                        <span className="ac-display text-[22px] font-medium text-[#090A0F] tabular-nums w-8 text-right">
                          {currentMomentum}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Direct Snappy Toast */}
                  <motion.div
                    key={activeToast.text}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: EASE }}
                    className="rounded-full bg-white border border-[#ededed] px-4 py-2.5 shadow-[0_8px_20px_rgba(9,10,15,0.05)] inline-flex items-center gap-3 max-w-full"
                  >
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-semibold tabular-nums shrink-0">
                      {activeToast.delta}
                    </span>
                    <span className="text-[13px] font-medium text-[#090A0F] truncate">
                      {activeToast.text}
                    </span>
                  </motion.div>
                </div>

                {/* Right Card: Animated Pipeline Progress */}
                <div className="lg:col-span-7 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-6">
                  <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
                    <span className="ac-mono text-[12px] text-[#484a61]">
                      2026 release &middot; active pipeline
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D91B1B]" />
                      Live
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <div className="text-[12px] text-[#484a61]">Multi-platform readiness</div>
                        <div className="flex items-baseline gap-2.5 mt-1">
                          <span className="ac-display text-[32px] font-medium text-[#090A0F] tabular-nums">
                            {targetPct}%
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-medium tabular-nums">
                            +{6 + tick * 2}% vs prior beat
                          </span>
                        </div>
                      </div>
                      <span className="text-[12px] text-[#6B7280]">
                        B2C &amp; B2B active cycle
                      </span>
                    </div>

                    <div className="h-2 w-full rounded-full bg-[#f0f0f2] overflow-hidden">
                      <motion.div
                        animate={{ width: `${targetPct}%` }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="h-full rounded-full bg-[#D91B1B]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-[#f0f0f0]">
                    <div className="ac-mono text-[12px] text-[#6B7280]">Channels</div>
                    {[
                      {
                        Icon: YoutubeLogo,
                        name: "@MahtimOfficial",
                        sub: "Flagship video premieres",
                        pct: tick >= 2 ? 95 : 80,
                        state: tick >= 2 ? "Active" : "Syncing",
                      },
                      {
                        Icon: MicrophoneStage,
                        name: "@MahtimOntheMic",
                        sub: "Raw acoustic sessions",
                        pct: tick >= 1 ? 88 : 65,
                        state: tick >= 1 ? "Verified" : "Preparing",
                      },
                      {
                        Icon: SpotifyLogo,
                        name: "Spotify Artist Catalog",
                        sub: "8-year streaming archive",
                        pct: tick >= 3 ? 100 : 85,
                        state: tick >= 3 ? "Live" : "Routing",
                      },
                    ].map((row) => {
                      const Icon = row.Icon;
                      return (
                        <div
                          key={row.name}
                          className="flex items-center justify-between gap-4 py-2"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-[#f6f7f9] flex items-center justify-center shrink-0">
                              <Icon weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[14px] font-medium text-[#090A0F] truncate">
                                {row.name}
                              </div>
                              <div className="text-[12px] text-[#484a61] truncate">
                                {row.sub}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="hidden sm:block w-24 h-1.5 rounded-full bg-[#f0f0f2] overflow-hidden">
                              <motion.div
                                animate={{ width: `${row.pct}%` }}
                                transition={{ duration: 0.35, ease: EASE }}
                                className="h-full rounded-full bg-[#D91B1B]"
                              />
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-medium min-w-[76px] text-center">
                              {row.state}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 02: Creative Brief Composer + Activity Timeline (Fixed heights prevent layout freeze!) */}
            {activeScene === 1 && (
              <motion.div
                key="scene-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Card: Brief Composer */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#f0f0f0]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#f6f7f9] border border-[#dfe4ea] flex items-center justify-center text-[12px] font-semibold text-[#090A0F]">
                        B2B
                      </div>
                      <div>
                        <div className="text-[15px] font-semibold text-[#090A0F]">
                          Cinema &amp; Brand Commission
                        </div>
                        <div className="text-[12px] text-[#484a61]">
                          contact@mahtiminc.com
                        </div>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                        tick >= 3
                          ? "bg-[#FCEBEB] text-[#D91B1B]"
                          : "bg-[#f6f7f9] text-[#484a61]"
                      }`}
                    >
                      {tick >= 3 ? "Dispatched" : "Active brief"}
                    </span>
                  </div>

                  {/* Desk Processing Steps */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[13px] font-medium text-[#D91B1B]">
                      {tick < 2 ? (
                        <CircleNotch className="w-4 h-4 animate-spin" />
                      ) : (
                        <Check weight="bold" className="w-4 h-4" />
                      )}
                      <span>
                        {tick === 0
                          ? "Desk is reviewing creative scope..."
                          : tick === 1
                          ? "Preparing audio & visual treatment..."
                          : "Treatment ready for partner sign-off"}
                      </span>
                    </div>

                    <div className="space-y-2 pl-1">
                      {[
                        "Validating performing arts & stage rider",
                        "Aligning Sheikh Sarwar Hussaini Shoikot direction",
                        "Scheduling acoustic vocal & studio master dates",
                      ].map((stepLabel, idx) => {
                        const done = tick >= idx;
                        return (
                          <div
                            key={stepLabel}
                            className="flex items-center gap-2.5 text-[13px]"
                          >
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                                done
                                  ? "bg-[#D91B1B] text-white"
                                  : "bg-[#f0f0f2] text-[#6B7280]"
                              }`}
                            >
                              <Check weight="bold" className="w-2.5 h-2.5" />
                            </span>
                            <span className={done ? "text-[#090A0F]" : "text-[#6B7280]"}>
                              {stepLabel}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Always-mounted Pitch Box (smooth typewriter without layout shift) */}
                  <div className="rounded-[12px] bg-[#FAF8F6] border border-[#E6E2DC] p-4 text-[13px] text-[#333333] leading-[1.6] min-h-[76px]">
                    {pitchMessage.slice(0, pitchRevealLen)}
                  </div>

                  {/* Footer CTA Morphing */}
                  <div className="pt-1 flex items-center justify-between">
                    <div
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
                        tick >= 3
                          ? "bg-[#FCEBEB] text-[#D91B1B]"
                          : "bg-[#D91B1B] text-white"
                      }`}
                    >
                      {tick >= 3 ? (
                        <>
                          <Check weight="bold" className="w-4 h-4" />
                          <span>Brief sent</span>
                        </>
                      ) : (
                        <>
                          <PaperPlaneTilt weight="fill" className="w-4 h-4" />
                          <span>Review &amp; send</span>
                        </>
                      )}
                    </div>

                    <span className="text-[12px] text-[#484a61]">
                      Private NDA protected
                    </span>
                  </div>
                </div>

                {/* Right Card: Activity & Follow-up Timeline */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="ac-mono text-[12px] text-[#6B7280]">
                    Partner &amp; production activity
                  </div>

                  <div className="space-y-1 text-[13px]">
                    <div className="flex items-center justify-between py-2.5 border-b border-[#f5f5f5]">
                      <span className="text-[#090A0F] font-medium">
                        Initial vocal &amp; score brief logged
                      </span>
                      <span className="text-[#6B7280] tabular-nums">8 days ago</span>
                    </div>
                    <div className="flex items-center justify-between py-2.5 border-b border-[#f5f5f5]">
                      <span className="text-[#090A0F] font-medium">
                        Acoustic demo reviewed by Creative Desk
                      </span>
                      <span className="text-[#6B7280] tabular-nums">4 days ago</span>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <span className="text-[#090A0F] font-medium">
                        Final release clearance status
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                          tick >= 3
                            ? "bg-[#FCEBEB] text-[#D91B1B]"
                            : "bg-[#f6f7f9] text-[#484a61]"
                        }`}
                      >
                        {tick >= 3 ? "Confirmed today" : "Follow up"}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`rounded-[12px] bg-[#FAF8F6] border p-4 space-y-2 transition-colors duration-200 ${
                      tick >= 2 ? "border-[#D91B1B]" : "border-[#E6E2DC]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-[#090A0F]">
                        Re: Studio Master &amp; Visual Cut
                      </span>
                      <span className="ac-mono text-[12px] text-[#D91B1B]">
                        {tick >= 3 ? "Sent" : "Draft ready"}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#484a61] leading-[1.55]">
                      Routed via Mehedi Hasan Munshi (PS to CEO) and Sheikh Sarwar Hussaini Shoikot (Creative Director).
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 03: Checklist Cascade & Channel Batch Rollout */}
            {activeScene === 2 && (
              <motion.div
                key="scene-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Card: Sequential Deliverables Batch */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
                    <div>
                      <div className="ac-mono text-[12px] text-[#6B7280]">
                        Release cycle 8
                      </div>
                      <div className="text-[16px] font-semibold text-[#090A0F]">
                        Master Distribution Queue
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-medium tabular-nums">
                      {tick + 1} of 4 ready
                    </span>
                  </div>

                  <div className="space-y-1">
                    {[
                      { title: "@MahtimOfficial · 4K Visual Premiere", meta: "YouTube Flagship" },
                      { title: "@MahtimOntheMic · Unplugged Cut", meta: "Acoustic Series" },
                      { title: "Spotify Artist · Verified Master", meta: "Global Streaming" },
                      { title: "Press & Commercial Rights Pack", meta: "B2B & Media Kit" },
                    ].map((item, idx) => {
                      const ready = tick >= idx;
                      return (
                        <div
                          key={item.title}
                          className={`flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 border-[#f5f5f5] transition-opacity duration-200 ${
                            ready ? "opacity-100" : "opacity-45"
                          }`}
                        >
                          <div>
                            <div className="text-[14px] font-medium text-[#090A0F]">
                              {item.title}
                            </div>
                            <div className="text-[12px] text-[#484a61]">{item.meta}</div>
                          </div>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200 ${
                              ready
                                ? "bg-[#D91B1B] text-white"
                                : "bg-[#f6f7f9] text-[#6B7280]"
                            }`}
                          >
                            <Check weight="bold" className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Card: Synchronized Rollout Accordion */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="ac-mono text-[12px] text-[#6B7280]">
                        Global promotion
                      </div>
                      <div className="text-[16px] font-semibold text-[#090A0F]">
                        Synchronized Multi-Platform Drop
                      </div>
                    </div>
                    <Broadcast weight="regular" className="w-5 h-5 text-[#D91B1B]" />
                  </div>

                  <div className="h-2 w-full rounded-full bg-[#f0f0f2] overflow-hidden">
                    <motion.div
                      animate={{ width: `${(tick + 1) * 25}%` }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="h-full rounded-full bg-[#D91B1B]"
                    />
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        label: "Performing Arts & Live Bookings",
                        detail: "Concerts, festival headline slots & corporate galas.",
                      },
                      {
                        label: "Audio & Visual Production",
                        detail: "Original scores, playback singing & visual direction.",
                      },
                      {
                        label: "Privacy & Discretion Protocol",
                        detail: "Zero public physical address disclosure; inquiries handled via contact@mahtiminc.com.",
                      },
                    ].map((row, idx) => {
                      const expanded = tick % 3 === idx;
                      return (
                        <div
                          key={row.label}
                          className={`rounded-[12px] border px-4 py-3 transition-colors duration-200 ${
                            expanded
                              ? "border-[#D91B1B] bg-[#FAF8F6]"
                              : "border-[#ededed] bg-[#FAF8F6]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[14px] font-medium text-[#090A0F]">
                              {row.label}
                            </span>
                            <span
                              className={`w-2 h-2 rounded-full transition-colors ${
                                expanded ? "bg-[#D91B1B]" : "bg-[#cccccc]"
                              }`}
                            />
                          </div>
                          <p
                            className={`text-[13px] text-[#484a61] mt-1 transition-opacity duration-200 ${
                              expanded ? "opacity-100" : "opacity-55"
                            }`}
                          >
                            {row.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SCENE 04: 2x2 KPI Grid + Animated Area Spline + 3-Step Executive Sign-Off */}
            {activeScene === 3 && (
              <motion.div
                key="scene-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Card: KPI + Self-Drawing Area Chart */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="ac-mono text-[12px] text-[#D91B1B]">
                      2018–2026 milestone report
                    </div>
                    <FilmSlate weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { k: "Years active", v: "8+" },
                      { k: "Best singer", v: "4\u00d7" },
                      { k: "Filmfare noms", v: "2\u00d7" },
                      { k: "Launch date", v: "Dec 5" },
                    ].map((m) => (
                      <div
                        key={m.k}
                        className="rounded-[12px] bg-[#FAF8F6] border border-[#E6E2DC] p-3"
                      >
                        <div className="text-[12px] text-[#484a61]">{m.k}</div>
                        <div className="ac-display text-[20px] font-medium text-[#090A0F] mt-1 tabular-nums">
                          {m.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fast Animated Vector Area Chart (2018 -> 2026) */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between text-[12px] text-[#484a61] mb-2 tabular-nums">
                      <span>2018 &middot; First recordings</span>
                      <span>2026 &middot; Achievers&apos; jury winner</span>
                    </div>
                    <svg viewBox="0 0 400 100" className="w-full h-24 overflow-visible">
                      <defs>
                        <linearGradient id="mahtimCleanArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#D91B1B" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#D91B1B" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 8 88 C 85 84, 150 64, 215 48 C 280 34, 335 20, 392 10 L 392 98 L 8 98 Z"
                        fill="url(#mahtimCleanArea)"
                      />
                      <motion.path
                        d="M 8 88 C 85 84, 150 64, 215 48 C 280 34, 335 20, 392 10"
                        fill="none"
                        stroke="#D91B1B"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.65, ease: EASE }}
                      />
                    </svg>
                  </div>
                </div>

                {/* Right Card: Executive Approval Gate */}
                <div className="lg:col-span-6 rounded-[16px] bg-white border border-[#ededed] p-6 shadow-[0_8px_24px_rgba(9,10,15,0.05)] space-y-5">
                  <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
                    <div>
                      <div className="ac-mono text-[12px] text-[#6B7280]">Approvals</div>
                      <div className="text-[16px] font-semibold text-[#090A0F]">
                        Executive Sign-Off Before Launch
                      </div>
                    </div>
                    <LockSimple weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#FAF8F6] border border-[#E6E2DC] px-4 py-3">
                      <div>
                        <div className="text-[14px] font-medium text-[#090A0F]">
                          Mehedi Hasan Munshi
                        </div>
                        <div className="text-[12px] text-[#484a61]">
                          Private Secretary to CEO &amp; Admin
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#FCEBEB] text-[#D91B1B] text-[12px] font-medium">
                        Done
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#FAF8F6] border border-[#E6E2DC] px-4 py-3">
                      <div>
                        <div className="text-[14px] font-medium text-[#090A0F]">
                          Sheikh Sarwar Hussaini Shoikot
                        </div>
                        <div className="text-[12px] text-[#484a61]">
                          Creative Director
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                          tick >= 1
                            ? "bg-[#FCEBEB] text-[#D91B1B]"
                            : "bg-white border border-[#dfe4ea] text-[#484a61]"
                        }`}
                      >
                        {tick >= 1 ? "Done" : "Reviewing"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-[12px] bg-[#FAF8F6] border border-[#E6E2DC] px-4 py-3">
                      <div>
                        <div className="text-[14px] font-medium text-[#090A0F]">
                          Mahtim Shakib Rahman
                        </div>
                        <div className="text-[12px] text-[#484a61]">
                          Founder &amp; CEO
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-200 ${
                          tick >= 2
                            ? "bg-[#D91B1B] text-white"
                            : "bg-white border border-[#dfe4ea] text-[#484a61]"
                        }`}
                      >
                        {tick >= 2 ? "Approved" : "Waiting"}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quiet Beat Stepper Inside #f6f7f9 Container */}
          <div className="mt-8 pt-5 border-t border-[#e5e7eb] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setFrame(activeScene * 4 + idx)}
                  aria-label={`Sequence step ${idx + 1}`}
                  className={`h-2 rounded-full transition-[width,background-color] duration-150 ${
                    tick === idx ? "w-8 bg-[#D91B1B]" : "w-2 bg-[#d4d6dd] hover:bg-[#a6aab5]"
                  }`}
                />
              ))}
            </div>
            <span className="ac-mono text-[12px] text-[#484a61] tabular-nums">
              Step {tick + 1} of 4
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
