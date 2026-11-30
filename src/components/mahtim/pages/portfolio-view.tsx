"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, YoutubeLogo, SpotifyLogo, FilmSlate, MicrophoneStage } from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import { KineticHeadline, RevealBlock } from "../motion-primitives";

export function PortfolioPageView() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "youtube" | "spotify" | "b2b">("all");

  const channels = [
    {
      id: "official-yt",
      category: "youtube",
      badge: "YouTube Flagship",
      title: "@MahtimOfficial",
      metric: "Primary Video Hub",
      desc: "Official music videos, original singles, film playback visuals, and landmark digital premieres.",
      image: "/images/live-stage.jpg",
      href: "https://www.youtube.com/@MahtimOfficial",
      external: true,
      Icon: YoutubeLogo,
    },
    {
      id: "mic-yt",
      category: "youtube",
      badge: "Acoustic Sessions",
      title: "@MahtimOntheMic",
      metric: "Vocal Series",
      desc: "Microphone-first raw vocal performances stripping arrangements back to pure voice and craft.",
      image: "/images/vocal-session-mic.jpg",
      href: "https://www.youtube.com/@MahtimOntheMic",
      external: true,
      Icon: MicrophoneStage,
    },
    {
      id: "spotify-hub",
      category: "spotify",
      badge: "Verified Artist",
      title: "Spotify Discography",
      metric: "8-Year Catalog",
      desc: "Continuous catalog of original studio singles, acoustic collaborations, and OTT playback tracks.",
      image: "/images/spotify-vinyl-master.jpg",
      href: "https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq",
      external: true,
      Icon: SpotifyLogo,
    },
    {
      id: "b2b-production",
      category: "b2b",
      badge: "B2B Studio",
      title: "Cinema & Brand Campaigns",
      metric: "Enterprise Desk",
      desc: "Filmfare-nominated playback singing, original scoring, visual storytelling, and campaign promotion.",
      image: "/images/av-production.jpg",
      href: "/contact",
      external: false,
      Icon: FilmSlate,
    },
  ];

  const visible =
    selectedCategory === "all"
      ? channels
      : channels.filter((c) => c.category === selectedCategory);

  return (
    <MahtimPageShell>
      {/* 1. Clean AssetClass Editorial Header */}
      <section className="bg-white text-[#090A0F] pt-14 pb-16 lg:pt-20 lg:pb-20 px-6 sm:px-7 border-b border-[#ededed]">
        <div className="max-w-[1384px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[700px] space-y-5">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#484a61]">
              <Link href="/" className="hover:text-[#D91B1B] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#D91B1B]">Portfolio</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              text="Verified channels, discography &"
              accentText="B2B commissions"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.1] text-[#090A0F]"
            />

            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              Direct access to Mahtim Shakib&apos;s YouTube series, Spotify streaming archive, and Mahtim Inc. Ltd. commercial productions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Works" },
                { id: "youtube", label: "YouTube" },
                { id: "spotify", label: "Spotify" },
                { id: "b2b", label: "B2B Production" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedCategory(t.id)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium border transition-colors ${
                  selectedCategory === t.id
                    ? "bg-[#D91B1B] text-white border-[#D91B1B]"
                    : "bg-white text-[#484a61] border-[#dfe4ea] hover:text-[#090A0F]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Paddle-Style Featured Split Lead Card */}
      <section className="bg-[#f6f7f9] py-20 lg:py-24 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto space-y-8">
          <RevealBlock>
            <div className="rounded-[24px] bg-[#141312] text-white overflow-hidden border border-white/10 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="text-[13px] font-medium text-[#FCEBEB]">Featured Reel · 2026</div>
                  <h2 className="ac-display text-[32px] sm:text-[36px] font-medium leading-[1.15]">
                    Magic, in the Making
                  </h2>
                  <p className="text-[15px] text-white/75 leading-[1.55]">
                    An eight-year creative continuum spanning performing arts, original music videos, intimate vocal sessions, and enterprise campaign direction.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.youtube.com/@MahtimOfficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
                  >
                    <span>Watch @MahtimOfficial</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full border border-white/20 hover:bg-white/10 text-white text-[14px] font-medium transition-colors"
                  >
                    <span>Open Spotify</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[420px] bg-[#090A0F] overflow-hidden">
                <video
                  src="/videos/mahtim-hero.mp4"
                  poster="/images/av-production.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onCanPlay={(e) => {
                    e.currentTarget.muted = true;
                    e.currentTarget.play().catch(() => {});
                  }}
                  className="absolute inset-0 w-full h-full object-contain opacity-90"
                />
              </div>
            </div>
          </RevealBlock>

          {/* 3. Asymmetric Channel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((item, idx) => {
              const Icon = item.Icon;
              const Inner = (
                <div className="rounded-[20px] bg-white border border-[#ededed] overflow-hidden hover:border-[#D91B1B] transition-colors h-full flex flex-col">
                  <div className="relative aspect-[16/9] bg-[#090A0F]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#D91B1B]">
                          <Icon weight="regular" className="w-4 h-4" />
                          <span>{item.badge}</span>
                        </span>
                        <span className="ac-mono text-[#484a61]">{item.metric}</span>
                      </div>
                      <h3 className="ac-display text-[24px] font-medium text-[#090A0F]">
                        {item.title}
                      </h3>
                      <p className="text-[14px] text-[#484a61] leading-[1.55]">{item.desc}</p>
                    </div>
                    <div className="pt-4 border-t border-[#ededed] flex items-center justify-between text-[13px] font-medium text-[#090A0F]">
                      <span>{item.external ? "Open verified platform" : "Commission via inquiry desk"}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D91B1B]" />
                    </div>
                  </div>
                </div>
              );

              return (
                <RevealBlock key={item.id} delay={idx * 0.04}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <Link href={item.href} className="block h-full">
                      {Inner}
                    </Link>
                  )}
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>
    </MahtimPageShell>
  );
}
