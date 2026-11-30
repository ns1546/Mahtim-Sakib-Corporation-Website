"use client";

import React from "react";
import { Trophy, FilmSlate, MusicNote, Medal, YoutubeLogo, SpotifyLogo } from "@phosphor-icons/react";

export function MahtimMetricsBanner() {
  const credentials = [
    {
      title: "Daily Star OTT",
      sub: "Best Singer · 2023–2025",
      Icon: Trophy,
    },
    {
      title: "Achievers' Award",
      sub: "Jury Best Singer · 2026",
      Icon: Trophy,
    },
    {
      title: "Filmfare",
      sub: "Playback Nominee · 2022 & 2024",
      Icon: FilmSlate,
    },
    {
      title: "Asian Fair Awards",
      sub: "Honored · 2020",
      Icon: Medal,
    },
    {
      title: "Florida Assoc., USA",
      sub: "International Honor",
      Icon: MusicNote,
    },
    {
      title: "@MahtimOfficial",
      sub: "YouTube Flagship",
      Icon: YoutubeLogo,
    },
    {
      title: "@MahtimOntheMic",
      sub: "Acoustic Series",
      Icon: YoutubeLogo,
    },
    {
      title: "Spotify Artist",
      sub: "Verified Catalog",
      Icon: SpotifyLogo,
    },
  ];

  return (
    <section
      aria-label="Honors and official channels"
      className="bg-white py-16 lg:py-20 px-6 sm:px-7"
    >
      <div className="max-w-[1384px] mx-auto space-y-10">
        {/* Centered AssetClass-exact quiet 18px label (`preset-1ile6fv`) */}
        <p className="text-center text-[16px] sm:text-[18px] font-medium text-[#484a61] leading-[1.5]">
          Honored across national OTT, cinema &amp; international stages
        </p>

        {/* Clean borderless AssetClass monochrome marquee strip (`gap: 64px` matching `65px`) */}
        <div className="py-2 overflow-hidden ac-marquee-mask">
          <div className="ac-marquee-track items-center gap-14 sm:gap-16">
            {[...credentials, ...credentials].map((item, idx) => {
              const Icon = item.Icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3 shrink-0 opacity-75 hover:opacity-100 transition-opacity"
                >
                  <Icon weight="regular" className="w-5 h-5 text-[#090A0F] shrink-0" />
                  <div className="flex items-baseline gap-2.5 whitespace-nowrap">
                    <span className="ac-display text-[17px] font-medium text-[#090A0F]">
                      {item.title}
                    </span>
                    <span className="text-[13px] text-[#6B7280] font-normal">
                      {item.sub}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
