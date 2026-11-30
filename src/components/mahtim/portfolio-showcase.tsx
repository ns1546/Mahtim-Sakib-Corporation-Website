"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, YoutubeLogo, SpotifyLogo, FacebookLogo, InstagramLogo } from "@phosphor-icons/react";
import { KineticHeadline } from "./motion-primitives";

interface WorkItem {
  id: string;
  category: string;
  badge: string;
  title: string;
  summary: string;
  cta: string;
  href: string;
  image: string;
  external: boolean;
  theme: "dark" | "sindoor" | "stone" | "white";
}

function PayPalLayeredCard({
  item,
  index,
  total,
}: {
  item: WorkItem;
  index: number;
  total: number;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Subtle PayPal layered-card scroll scale & depth recede as next card stacks over
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const isLast = index === total - 1;
  const cardScale = useTransform(smooth, [0, 1], [1, isLast ? 1 : 0.94]);
  const mediaScale = useTransform(smooth, [0, 1], [1.06, 1]);

  const themeClasses = {
    dark: "bg-[#141312] text-white border border-white/10",
    sindoor: "bg-[#D91B1B] text-white border border-[#B21111]",
    stone: "bg-[#FAF8F6] text-[#090A0F] border border-[#E6E2DC]",
    white: "bg-white text-[#090A0F] border border-[#dfe4ea]",
  }[item.theme];

  const badgeClasses = {
    dark: "text-[#FCEBEB]",
    sindoor: "text-white/90",
    stone: "text-[#D91B1B]",
    white: "text-[#D91B1B]",
  }[item.theme];

  const descClasses = {
    dark: "text-white/75",
    sindoor: "text-white/85",
    stone: "text-[#484a61]",
    white: "text-[#484a61]",
  }[item.theme];

  const buttonClasses = {
    dark: "bg-[#D91B1B] hover:bg-[#B21111] text-white",
    sindoor: "bg-white hover:bg-[#FAF8F6] text-[#090A0F]",
    stone: "bg-[#141312] hover:bg-[#D91B1B] text-white",
    white: "bg-[#141312] hover:bg-[#D91B1B] text-white",
  }[item.theme];

  const topOffsetPx = 128 + index * 18;

  const CardAction = item.external ? (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-[14px] font-medium transition-colors w-fit ${buttonClasses}`}
    >
      <span>{item.cta}</span>
      <ArrowUpRight weight="bold" className="w-4 h-4" />
    </a>
  ) : (
    <Link
      href="/contact"
      className={`inline-flex items-center gap-2.5 h-[46px] px-6 rounded-full text-[14px] font-medium transition-colors w-fit ${buttonClasses}`}
    >
      <span>{item.cta}</span>
      <ArrowUpRight weight="bold" className="w-4 h-4" />
    </Link>
  );

  return (
    <div
      ref={containerRef}
      style={{ top: `${topOffsetPx}px` }}
      className="sticky pb-8 lg:pb-12"
    >
      <motion.article
        style={{ scale: cardScale, transformOrigin: "top center" }}
        className={`rounded-[24px] overflow-hidden shadow-[0_22px_54px_rgba(9,10,15,0.12)] grid grid-cols-1 lg:grid-cols-12 min-h-[420px] lg:min-h-[460px] ${themeClasses}`}
      >
        {/* Left Content Half (matches PayPal layered-card-header-container) */}
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <div className={`text-[13px] font-medium ${badgeClasses}`}>{item.badge}</div>
            <h3 className="ac-display text-[30px] sm:text-[38px] lg:text-[42px] font-medium leading-[1.12]">
              {item.title}
            </h3>
            <p className={`text-[16px] sm:text-[17px] leading-[1.55] max-w-[440px] ${descClasses}`}>
              {item.summary}
            </p>
          </div>

          <div>{CardAction}</div>
        </div>

        {/* Right Full-Bleed Visual Half (matches PayPal layered-card-media-container) */}
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-full overflow-hidden bg-[#090A0F]">
          <motion.div style={{ scale: mediaScale }} className="absolute inset-0">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export function MahtimPortfolioShowcase() {
  const [filter, setFilter] = useState<"all" | "youtube" | "spotify" | "b2b">("all");

  const filterTabs = [
    { id: "all" as const, label: "All Works" },
    { id: "youtube" as const, label: "YouTube" },
    { id: "spotify" as const, label: "Spotify" },
    { id: "b2b" as const, label: "B2B Production" },
  ];

  const works: WorkItem[] = [
    {
      id: "mahtim-official",
      category: "youtube",
      badge: "YouTube Flagship",
      title: "@MahtimOfficial",
      summary:
        "Official music videos, original singles, and film playback premieres crafted for global digital audiences.",
      cta: "Open @MahtimOfficial",
      href: "https://www.youtube.com/@MahtimOfficial",
      image: "/images/live-stage.jpg",
      external: true,
      theme: "dark",
    },
    {
      id: "mahtim-mic",
      category: "youtube",
      badge: "Acoustic Series",
      title: "@MahtimOntheMic",
      summary:
        "Microphone-first raw vocal sessions and stripped-back unplugged arrangements.",
      cta: "Watch @MahtimOntheMic",
      href: "https://www.youtube.com/@MahtimOntheMic",
      image: "/images/vocal-session-mic.jpg",
      external: true,
      theme: "sindoor",
    },
    {
      id: "spotify-artist",
      category: "spotify",
      badge: "Verified Artist",
      title: "Spotify Discography",
      summary:
        "Eight years of original tracks, singles, and chart-recognized OTT soundtracks streaming worldwide.",
      cta: "Listen on Spotify",
      href: "https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq",
      image: "/images/spotify-vinyl-master.jpg",
      external: true,
      theme: "stone",
    },
    {
      id: "b2b-playback",
      category: "b2b",
      badge: "B2B Commissions",
      title: "Cinema & Brand Production",
      summary:
        "Playback singing, original scoring, creative direction by Sheikh Sarwar Hussaini Shoikot, and global promotion.",
      cta: "Commission Work",
      href: "/contact",
      image: "/images/av-production.jpg",
      external: false,
      theme: "white",
    },
  ];

  const visible = filter === "all" ? works : works.filter((w) => w.category === filter);

  return (
    <section
      id="portfolio"
      className="relative bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7 rounded-t-[24px]"
    >
      <div className="max-w-[1384px] mx-auto space-y-14">
        {/* Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-[600px] space-y-3">
            <KineticHeadline
              as="h2"
              text="Selected channels & productions"
              className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
            />
            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              Choose how you explore—stream our official channels directly or commission B2B work.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-[#f6f7f9] border border-[#dfe4ea] self-start">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-full text-[13px] font-medium transition-colors ${
                    active ? "text-white" : "text-[#484a61] hover:text-[#090A0F]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ac-port-filter"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#D91B1B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PayPal-Style Sticky-Stacking Layered Cards */}
        <div className="relative">
          {visible.map((item, idx) => (
            <PayPalLayeredCard
              key={item.id}
              item={item}
              index={idx}
              total={visible.length}
            />
          ))}
        </div>

        {/* Clean Social Bar */}
        <div className="pt-8 border-t border-[#ededed] flex flex-wrap items-center justify-between gap-4">
          <span className="text-[14px] text-[#484a61]">
            Verified social channels for Mahtim Shakib &amp; Mahtim Inc. Ltd.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {[
              { href: "https://www.youtube.com/@MahtimOfficial", Icon: YoutubeLogo, label: "YouTube" },
              { href: "https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq", Icon: SpotifyLogo, label: "Spotify" },
              { href: "https://www.facebook.com/mahtimshakib.official/", Icon: FacebookLogo, label: "Facebook" },
              { href: "https://www.instagram.com/mahtimofficial/?hl=en", Icon: InstagramLogo, label: "Instagram" },
            ].map((s) => {
              const Icon = s.Icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F6] border border-[#E6E2DC] text-[13px] font-medium text-[#090A0F] hover:border-[#D91B1B] hover:text-[#D91B1B] transition-colors"
                >
                  <Icon weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
