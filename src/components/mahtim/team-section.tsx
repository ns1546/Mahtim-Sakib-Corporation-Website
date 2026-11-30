"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, MicrophoneStage } from "@phosphor-icons/react";
import { KineticHeadline, MAHTIM_EASE } from "./motion-primitives";

const EASE = MAHTIM_EASE;

export function MahtimTeamSection() {
  const [selectedSupportIdx, setSelectedSupportIdx] = useState(0);

  const founder = {
    id: "mahtim",
    initials: "MR",
    name: "Mahtim Shakib Rahman",
    role: "Founder | Chief Executive Officer",
    focusPillars: [
      "Artistic Vision",
      "Performing Arts",
      "Playback & Composition",
      "Executive Direction",
    ],
    credentials: [
      "8+ Years in the Making",
      "4× Best Singer Honors",
      "2× Filmfare Nominee",
    ],
    note: "Architect of Mahtim Inc. Ltd.'s eight-year musical odyssey — leading flagship live performing arts, playback singing, original composition, and confidential B2B media production.",
    contactRoute: "Executive Office via contact@mahtiminc.com",
  };

  const leadershipRoster = [
    {
      id: "shoikot",
      initials: "SS",
      name: "Sheikh Sarwar Hussaini Shoikot",
      role: "Creative Director",
      focus: "Visual Narrative · Audio-Visual Direction · Campaigns",
      note: "Steers visual identity, video storytelling language, and multi-platform creative direction across B2C digital releases and B2B productions.",
      contactRoute: "Creative Desk via contact@mahtiminc.com",
    },
    {
      id: "mehedi",
      initials: "MH",
      name: "Mehedi Hasan Munshi",
      role: "Admin | PS to CEO",
      focus: "Executive Coordination · Contracts · Inquiry Routing",
      note: "Primary administrative point of contact for live performing arts bookings, brand production agreements, press requests, and CEO calendar governance.",
      contactRoute: "Direct Admin Desk: contact@mahtiminc.com",
    },
    {
      id: "firoz",
      initials: "MF",
      name: "Mohammad Firoz",
      role: "Chauffeur",
      focus: "Tour & Production Mobility · Schedule Logistics",
      note: "Dedicated mobility specialist ensuring dependable, discreet transit across live concert appearances, late-night studio calls, and video shoots.",
      contactRoute: "Logistics Coordinated via Admin Desk",
    },
  ];

  const activeSupport = leadershipRoster[selectedSupportIdx];

  return (
    <section
      id="team"
      className="bg-[#f6f7f9] text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7 border-y border-[#ededed]"
    >
      <div className="max-w-[1384px] mx-auto space-y-10">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[660px] space-y-3">
            <KineticHeadline
              as="h2"
              text="Leadership & direct team access"
              className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
            />
            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              Led by Founder &amp; CEO Mahtim Shakib Rahman alongside the core executive, creative, and operations desk.
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#090A0F] hover:text-[#D91B1B] transition-colors"
          >
            <span>Full executive directory</span>
            <ArrowUpRight weight="bold" className="w-4 h-4 text-[#D91B1B]" />
          </Link>
        </div>

        {/* HERO LIMELIGHT SPOTLIGHT: Mahtim Shakib Rahman */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative rounded-[24px] bg-[#141312] text-white border border-white/10 overflow-hidden p-8 sm:p-11 lg:p-14 shadow-[0_26px_70px_rgba(9,10,15,0.22)]"
        >
          {/* Ambient Sindoor Limelight Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 58% 65% at 14% 20%, rgba(217,27,27,0.26) 0%, rgba(217,27,27,0.06) 45%, transparent 75%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 8 Cols: Name, Role & Executive Limelight */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl bg-[#D91B1B] flex items-center justify-center font-semibold text-[15px] text-white shadow-[0_8px_24px_rgba(217,27,27,0.45)]">
                  <span>{founder.initials}</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-xl border border-[#D91B1B]"
                  />
                </div>
                <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[12px] font-medium text-[#FCEBEB]">
                  <span>{founder.role}</span>
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="ac-display text-[32px] sm:text-[42px] lg:text-[48px] font-medium leading-[1.08] text-white">
                  {founder.name}
                </h3>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: false, amount: 0.4 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="h-[2.5px] w-28 rounded-full bg-[#D91B1B]"
                />
                <p className="text-[16px] sm:text-[17px] text-white/80 leading-[1.6] max-w-[640px] pt-1">
                  {founder.note}
                </p>
              </div>

              {/* Credential Chips */}
              <div className="flex flex-wrap gap-2.5">
                {founder.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[12.5px] font-medium text-white/90"
                  >
                    {cred}
                  </span>
                ))}
              </div>
            </div>

            {/* Right 4 Cols: Pillars & Direct Action */}
            <div className="lg:col-span-4 rounded-[16px] bg-white/[0.05] border border-white/10 p-6 space-y-5">
              <div className="flex items-center justify-between text-[12px] text-white/65">
                <span className="inline-flex items-center gap-1.5 text-[#FCEBEB] font-medium">
                  <MicrophoneStage weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                  <span>Creative Mandate</span>
                </span>
                <span className="ac-mono">01 / 04</span>
              </div>

              <div className="space-y-2.5">
                {founder.focusPillars.map((pillar, pIdx) => (
                  <motion.div
                    key={pillar}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: 0.1 + pIdx * 0.06, ease: EASE }}
                    className="flex items-center gap-2.5 text-[14px] text-white/90"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D91B1B] shrink-0" />
                    <span>{pillar}</span>
                  </motion.div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 space-y-3">
                <div className="ac-mono text-[11.5px] text-white/60">{founder.contactRoute}</div>
                <a
                  href="#contact"
                  className="w-full h-[44px] rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Create Magic</span>
                  <ArrowRight weight="bold" className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Supporting Executive & Operations Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {leadershipRoster.map((member, idx) => {
            const isSelected = selectedSupportIdx === idx;
            return (
              <motion.button
                type="button"
                key={member.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.07, ease: EASE }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedSupportIdx(idx)}
                className={`text-left p-6 rounded-[16px] border transition-colors flex flex-col justify-between gap-5 ${
                  isSelected
                    ? "bg-white border-[#D91B1B] shadow-[0_14px_34px_rgba(9,10,15,0.08)]"
                    : "bg-white/90 border-[#ededed] hover:border-[#D91B1B]/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center font-semibold text-[13px] transition-colors ${
                        isSelected
                          ? "bg-[#D91B1B] text-white"
                          : "bg-[#FCEBEB] text-[#D91B1B]"
                      }`}
                    >
                      {member.initials}
                    </div>
                    <span className="ac-mono text-[12px] tabular-nums text-[#6B7280]">
                      0{idx + 2} / 04
                    </span>
                  </div>
                  <h3 className="text-[17px] font-semibold leading-snug text-[#090A0F]">
                    {member.name}
                  </h3>
                  <div className="text-[13px] font-medium text-[#D91B1B] mt-1">
                    {member.role}
                  </div>
                </div>
                <div className="pt-4 border-t border-[#ededed] text-[12.5px] text-[#52525B] flex items-center justify-between">
                  <span>{member.focus.split("·")[0].trim()}</span>
                  <ArrowRight
                    weight="bold"
                    className={`w-3.5 h-3.5 transition-transform ${
                      isSelected ? "text-[#D91B1B] translate-x-0.5" : "text-[#9CA3AF]"
                    }`}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Desk Detail Bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSupport.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="rounded-[14px] bg-white border border-[#ededed] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-[12.5px] font-semibold text-[#D91B1B]">{activeSupport.role}</div>
              <h4 className="ac-display text-[20px] font-medium text-[#090A0F]">
                {activeSupport.name}
              </h4>
              <p className="text-[14.5px] text-[#52525B] leading-[1.6]">{activeSupport.note}</p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
              <span className="ac-mono text-[12px] text-[#52525B]">{activeSupport.contactRoute}</span>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-[42px] px-5 rounded-full bg-[#090A0F] hover:bg-[#D91B1B] text-white text-[13.5px] font-medium transition-colors"
              >
                Route Inquiry
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
