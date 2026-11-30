"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import { KineticHeadline, RevealBlock } from "../motion-primitives";

export function TeamPageView() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const executiveTeam = [
    {
      initials: "MR",
      name: "Mahtim Shakib Rahman",
      role: "Founder | Chief Executive Officer",
      mandate: "Artistic Direction, Live Performing Arts & Playback Vocals",
      bio: "Founder of Mahtim Inc. Ltd. and architect of its eight-year sonic journey. Recipient of four Best Singer honors (2023–2025 Daily Star OTT & Bangladesh Achievers' Award 2026 Jury) and two Filmfare Best Playback Singer nominations.",
      desk: "Executive office via contact@mahtiminc.com",
    },
    {
      initials: "SS",
      name: "Sheikh Sarwar Hussaini Shoikot",
      role: "Creative Director",
      mandate: "Visual Storytelling, Campaign Direction & A/V Supervision",
      bio: "Leads visual identity, narrative music videos, cinema campaign direction, and digital release packaging across @MahtimOfficial, @MahtimOntheMic, and B2B client engagements.",
      desk: "Creative desk via contact@mahtiminc.com",
    },
    {
      initials: "MH",
      name: "Mehedi Hasan Munshi",
      role: "Admin | PS to CEO",
      mandate: "Executive Administration, Contracts & Inquiry Triage",
      bio: "Primary gateway for concerts, festival appearances, B2B production partnerships, scheduling, and press correspondence arriving at contact@mahtiminc.com.",
      desk: "Primary admin desk · contact@mahtiminc.com",
    },
    {
      initials: "MF",
      name: "Mohammad Firoz",
      role: "Chauffeur",
      mandate: "Confidential Tour Mobility & Studio Call Logistics",
      bio: "Dedicated company transport and schedule logistics specialist supporting punctual, confidential movement across studio recordings, live venues, and video sets.",
      desk: "Logistics coordinated via Admin desk",
    },
  ];

  const active = executiveTeam[selectedIdx];

  return (
    <MahtimPageShell>
      {/* 1. Light Clean AssetClass Hero */}
      <section className="bg-white text-[#090A0F] pt-14 pb-16 lg:pt-20 lg:pb-20 px-6 sm:px-7 border-b border-[#ededed]">
        <div className="max-w-[1384px] mx-auto space-y-5">
          <div className="flex items-center gap-2 text-[13px] font-medium text-[#484a61]">
            <Link href="/" className="hover:text-[#D91B1B] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#D91B1B]">Team</span>
          </div>

          <KineticHeadline
            as="h1"
            immediate
            text="Executive leadership &"
            accentText="operations directory"
            className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.1] text-[#090A0F] max-w-[780px]"
          />

          <p className="text-[18px] text-[#484a61] leading-[1.5] max-w-[640px]">
            Direct transparency into every role steering Mahtim Inc. Ltd.&apos;s performing arts, creative direction, administration, and tour mobility.
          </p>
        </div>
      </section>

      {/* 2. Asymmetric Founder Split + Interactive Roster Panel */}
      <section className="bg-[#f6f7f9] py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Active Profile Focus Card (Dark Paddle Plate) */}
          <div className="lg:col-span-5 rounded-[20px] bg-[#141312] text-white p-8 sm:p-10 border border-white/10 space-y-7 lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#D91B1B] flex items-center justify-center font-semibold text-[15px] text-white">
                {active.initials}
              </div>
              <span className="ac-mono text-[12px] text-white/65 tabular-nums">
                {selectedIdx + 1} of 4
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-[13px] font-medium text-[#FCEBEB]">{active.role}</div>
              <h2 className="ac-display text-[28px] sm:text-[32px] font-medium leading-[1.15]">
                {active.name}
              </h2>
              <div className="text-[14px] text-white/70">{active.mandate}</div>
            </div>

            <p className="text-[15px] text-white/80 leading-[1.6] pt-4 border-t border-white/10">
              {active.bio}
            </p>

            <div className="pt-4 border-t border-white/10 flex flex-col gap-4">
              <span className="ac-mono text-[12px] text-white/65">{active.desk}</span>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
              >
                <span>Route Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Directory List */}
          <div className="lg:col-span-7 space-y-4">
            {executiveTeam.map((member, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <RevealBlock key={member.name} delay={idx * 0.04}>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left p-6 sm:p-7 rounded-[16px] border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? "bg-white border-[#D91B1B] shadow-[0_8px_24px_rgba(9,10,15,0.06)]"
                        : "bg-white/80 border-[#ededed] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-[13px] font-semibold shrink-0 ${
                          isSelected
                            ? "bg-[#D91B1B] text-white"
                            : "bg-[#f6f7f9] text-[#090A0F] border border-[#dfe4ea]"
                        }`}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="ac-display text-[20px] font-medium text-[#090A0F]">
                          {member.name}
                        </h3>
                        <div className="text-[13px] font-medium text-[#D91B1B] mt-0.5">
                          {member.role}
                        </div>
                        <p className="text-[14px] text-[#484a61] mt-2 leading-[1.5]">
                          {member.mandate}
                        </p>
                      </div>
                    </div>
                    <span className="text-[13px] font-medium text-[#484a61] shrink-0">
                      {isSelected ? "Viewing" : "Select \u2192"}
                    </span>
                  </button>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Confidential Correspondence Protocol */}
      <section className="bg-white py-20 px-6 sm:px-7 border-t border-[#ededed]">
        <div className="max-w-[1384px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-[680px]">
            <h2 className="ac-display text-[26px] font-medium text-[#090A0F]">
              Single gateway for executive &amp; studio coordination
            </h2>
            <p className="text-[15px] text-[#484a61]">
              Physical location undisclosed publicly per company policy. Every brief sent to{" "}
              <span className="font-medium text-[#090A0F]">contact@mahtiminc.com</span>{" "}
              is routed directly to the relevant lead.
            </p>
          </div>
          <a
            href="mailto:contact@mahtiminc.com"
            className="inline-flex items-center justify-center h-[44px] px-6 rounded-full bg-[#141312] hover:bg-[#D91B1B] text-white text-[14px] font-medium transition-colors shrink-0"
          >
            Email contact@mahtiminc.com
          </a>
        </div>
      </section>
    </MahtimPageShell>
  );
}
