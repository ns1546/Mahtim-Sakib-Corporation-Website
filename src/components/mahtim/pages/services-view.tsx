"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  MicrophoneStage,
  Waveform,
  FilmSlate,
  GlobeHemisphereWest,
} from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import {
  KineticHeadline,
  MAHTIM_EASE,
  RevealBlock,
} from "../motion-primitives";

export function ServicesPageView() {
  const [audience, setAudience] = useState<"all" | "b2c" | "b2b">("all");
  const [selectedAnchor, setSelectedAnchor] = useState(0);

  const pillars = [
    {
      id: "performing-arts",
      tag: "B2C & B2B · Live Stage",
      scope: "both",
      title: "Performing Arts",
      headline: "Live concerts, festivals, and intimate acoustic galas",
      desc: "Delivering high-impact stage vocal performances across national auditoriums, university cultural festivals, corporate milestone events, and international diaspora stages.",
      image: "/images/live-stage.jpg",
      Icon: MicrophoneStage,
      deliverables: [
        "Headlining concert & festival performances",
        "Acoustic unplugged showcases & intimate sets",
        "Corporate galas & custom enterprise activations",
        "Complete stage audio rider & rehearsal supervision",
      ],
    },
    {
      id: "digital-contents",
      tag: "B2C Flagship · Original Series",
      scope: "b2c",
      title: "Digital Contents",
      headline: "Flagship releases & raw microphone-first video sessions",
      desc: "Connecting directly with audiences worldwide through official visual premieres on @MahtimOfficial and stripped-back vocal performances on @MahtimOntheMic.",
      image: "/images/vocal-session-mic.jpg",
      Icon: Waveform,
      deliverables: [
        "@MahtimOfficial official singles & music videos",
        "@MahtimOntheMic unplugged vocal sessions",
        "Long-form behind-the-scenes studio storytelling",
        "Direct audience engagement via Facebook & Instagram",
      ],
    },
    {
      id: "av-production",
      tag: "B2B Studio · Cinema & Brands",
      scope: "b2b",
      title: "Audio & Visual Production",
      headline: "Full-cycle playback vocals, scoring & narrative filmmaking",
      desc: "End-to-end production for film houses, OTT platforms, and commercial brands—pairing Filmfare-nominated vocal artistry with creative direction by Sheikh Sarwar Hussaini Shoikot.",
      image: "/images/av-production.jpg",
      Icon: FilmSlate,
      deliverables: [
        "Cinema & OTT playback singing commissions",
        "Original composition, sound design & vocal mixing",
        "Narrative music video & visual campaign direction",
        "NDA-compliant confidential studio workflow",
      ],
    },
    {
      id: "distribution-promo",
      tag: "B2C & B2B · Global Reach",
      scope: "both",
      title: "Distribution & Promotion",
      headline: "Synchronized catalog delivery across global streaming ecosystems",
      desc: "Coordinated release engineering across Spotify, YouTube, and regional media partners to ensure every creative work reaches its intended listeners sustainably.",
      image: "/images/spotify-vinyl-master.jpg",
      Icon: GlobeHemisphereWest,
      deliverables: [
        "Multi-platform release scheduling & metadata mastery",
        "Verified Spotify artist catalog curation",
        "Targeted press dispatches & digital premiere campaigns",
        "Cross-border diaspora promotion & partner syndication",
      ],
    },
  ];

  const visiblePillars =
    audience === "all"
      ? pillars
      : pillars.filter((p) => p.scope === "both" || p.scope === audience);

  return (
    <MahtimPageShell>
      {/* 1. Asymmetric Paddle Split Hero */}
      <section className="bg-[#FAF8F6] text-[#090A0F] pt-14 pb-20 lg:pt-20 lg:pb-24 px-6 sm:px-7 border-b border-[#E6E2DC]">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#484a61]">
              <Link href="/" className="hover:text-[#D91B1B] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#D91B1B]">Services</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              text="Four integrated pillars built for"
              accentText="listeners & brands"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.1] text-[#090A0F]"
            />

            <p className="text-[18px] text-[#484a61] leading-[1.5] max-w-[600px]">
              Mahtim Inc. Ltd. unifies B2C artistry and B2B media production under one disciplined studio architecture.
            </p>

            {/* Scope Filter Control */}
            <div className="inline-flex items-center p-1 rounded-full bg-white border border-[#E6E2DC]">
              {(
                [
                  { id: "all", label: "All Capabilities (4)" },
                  { id: "b2c", label: "Consumer (B2C)" },
                  { id: "b2b", label: "Enterprise (B2B)" },
                ] as const
              ).map((tab) => {
                const active = audience === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAudience(tab.id)}
                    className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                      active ? "text-white" : "text-[#484a61] hover:text-[#090A0F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="svc-scope-pill"
                        transition={{ type: "spring", stiffness: 340, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#D91B1B]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[20px] bg-[#141312] text-white p-8 border border-white/10 space-y-6">
              <div className="text-[12px] text-[#FCEBEB] font-medium">Operational Blueprint</div>
              <div className="ac-display text-[26px] font-medium leading-[1.2]">
                One studio desk for stage, cinema &amp; streaming
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <div className="ac-display text-[28px] font-medium text-[#D91B1B] tabular-nums">
                    B2C
                  </div>
                  <div className="text-[13px] text-white/75 mt-1">
                    Concerts, YouTube &amp; Spotify audiences
                  </div>
                </div>
                <div>
                  <div className="ac-display text-[28px] font-medium text-white tabular-nums">
                    B2B
                  </div>
                  <div className="text-[13px] text-white/75 mt-1">
                    Brands, film houses &amp; OTT commissions
                  </div>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center w-full h-[44px] rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
              >
                Request Production Scope
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Sidebar + Stacked Detailed Specification Rows */}
      <section className="bg-white py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto flex flex-col lg:flex-row gap-14 items-start">
          <aside className="w-full lg:w-[260px] shrink-0 lg:sticky lg:top-32 space-y-4">
            <div className="text-[12px] font-semibold text-[#6B7280]">Capability Index</div>
            <div className="border-l border-[#dfe4ea] pl-4 space-y-2">
              {visiblePillars.map((p, idx) => (
                <a
                  key={p.id}
                  href={`#${p.id}`}
                  onClick={() => setSelectedAnchor(idx)}
                  className={`block py-1.5 text-[14px] font-medium transition-colors ${
                    selectedAnchor === idx ? "text-[#D91B1B]" : "text-[#484a61] hover:text-[#090A0F]"
                  }`}
                >
                  {p.title}
                </a>
              ))}
            </div>
          </aside>

          <div className="flex-1 space-y-16 w-full">
            {visiblePillars.map((p, idx) => {
              const Icon = p.Icon;
              return (
                <RevealBlock key={p.id} delay={idx * 0.04}>
                  <article
                    id={p.id}
                    className="scroll-mt-32 rounded-[20px] border border-[#ededed] bg-[#fafafa] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-7 p-7 sm:p-10 space-y-6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#D91B1B]">
                          <Icon weight="regular" className="w-4 h-4" />
                          <span>{p.tag}</span>
                        </div>
                        <h2 className="ac-display text-[28px] sm:text-[32px] font-medium leading-[1.15] text-[#090A0F]">
                          {p.headline}
                        </h2>
                        <p className="text-[15px] text-[#484a61] leading-[1.55]">{p.desc}</p>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t border-[#ededed]">
                        {p.deliverables.map((d) => (
                          <div key={d} className="flex items-start gap-2.5 text-[14px] text-[#090A0F]">
                            <Check weight="bold" className="w-4 h-4 text-[#D91B1B] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-[#090A0F]">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. AssetClass B2C vs B2B Scope Matrix */}
      <section className="bg-[#f6f7f9] py-24 lg:py-28 px-6 sm:px-7 border-t border-[#ededed]">
        <div className="max-w-[1384px] mx-auto space-y-12">
          <div className="max-w-[640px] space-y-2">
            <h2 className="ac-display text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]">
              Comparing engagement modes
            </h2>
            <p className="text-[16px] text-[#484a61]">
              How Consumer (B2C) releases and Enterprise (B2B) commissions operate side-by-side.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[16px] bg-white border border-[#ededed] p-8 space-y-6">
              <div className="space-y-1">
                <div className="text-[13px] font-medium text-[#D91B1B]">Consumer Track (B2C)</div>
                <h3 className="ac-display text-[24px] font-medium text-[#090A0F]">
                  Audiences &amp; Live Listeners
                </h3>
              </div>
              <div className="divide-y divide-[#ededed] text-[14px]">
                {[
                  ["Primary Channels", "@MahtimOfficial, @MahtimOntheMic & Spotify"],
                  ["Stage Formats", "Concerts, unplugged shows & festival tours"],
                  ["Community Access", "Official Facebook & Instagram announcements"],
                ].map(([k, v]) => (
                  <div key={k} className="py-3.5 flex justify-between gap-4">
                    <span className="text-[#484a61]">{k}</span>
                    <span className="font-medium text-[#090A0F] text-right">{v}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#D91B1B]"
              >
                <span>Open Listener Channels</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="rounded-[16px] bg-[#141312] text-white border border-white/10 p-8 space-y-6">
              <div className="space-y-1">
                <div className="text-[13px] font-medium text-[#FCEBEB]">Enterprise Track (B2B)</div>
                <h3 className="ac-display text-[24px] font-medium text-white">
                  Brands, OTT &amp; Cinema Houses
                </h3>
              </div>
              <div className="divide-y divide-white/10 text-[14px]">
                {[
                  ["Creative Direction", "Sheikh Sarwar Hussaini Shoikot"],
                  ["Commission Desk", "Mehedi Hasan Munshi · contact@mahtiminc.com"],
                  ["Confidentiality", "Undisclosed physical studio & NDA protection"],
                ].map(([k, v]) => (
                  <div key={k} className="py-3.5 flex justify-between gap-4">
                    <span className="text-white/70">{k}</span>
                    <span className="font-medium text-white text-right">{v}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#FCEBEB]"
              >
                <span>Submit B2B Brief</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MahtimPageShell>
  );
}
