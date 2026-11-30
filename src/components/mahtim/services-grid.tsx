"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  MicrophoneStage,
  Waveform,
  FilmSlate,
  GlobeHemisphereWest,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { StudioMicrophoneIcon } from "./svgs";
import { KineticHeadline, KineticImageTitle, MAHTIM_EASE } from "./motion-primitives";

const EASE = MAHTIM_EASE;

export function MahtimServicesGrid() {
  const [activeChapter, setActiveChapter] = useState(0);
  const introImgRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: introScroll } = useScroll({
    target: introImgRef,
    offset: ["start 92%", "center 45%"],
  });
  const introSmooth = useSpring(introScroll, { stiffness: 105, damping: 24 });
  const introScale = useTransform(introSmooth, [0, 1], [0.84, 1]);
  const introRadius = useTransform(introSmooth, [0, 1], [24, 16]);
  const introInnerScale = useTransform(introSmooth, [0, 1], [1.12, 1]);

  const { scrollYProgress: tourScroll } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothOrbit = useSpring(tourScroll, { stiffness: 80, damping: 22 });
  const micOrbitDeg = useTransform(smoothOrbit, [0, 1], [0, 360]);

  const chapters = [
    {
      id: "performing-arts",
      navLabel: "Performing Arts",
      statementBold: "Live performances built to move audiences.",
      statementRest: "Concerts, unplugged showcases, and corporate galas.",
      heroImage: "/images/live-stage.jpg",
      heroCaption: "Concerts · Acoustic Galas · Stage Riders",
      Icon: MicrophoneStage,
      highlights: [
        {
          title: "Headlining stage sets",
          desc: "National and international festival appearances",
        },
        {
          title: "Acoustic & B2B galas",
          desc: "Intimate unplugged sets and brand milestone events",
        },
      ],
    },
    {
      id: "digital-contents",
      navLabel: "Digital Contents",
      statementBold: "Original series reaching listeners everywhere.",
      statementRest: "Direct releases across YouTube, Spotify, and social channels.",
      heroImage: "/images/vocal-session-mic.jpg",
      heroCaption: "@MahtimOfficial · @MahtimOntheMic · Spotify",
      Icon: Waveform,
      highlights: [
        {
          title: "@MahtimOfficial",
          desc: "Official music videos and digital premieres",
        },
        {
          title: "@MahtimOntheMic",
          desc: "Microphone-first acoustic vocal sessions",
        },
      ],
    },
    {
      id: "av-production",
      navLabel: "Audio & Visual Production",
      statementBold: "One creative house from melody to final cut.",
      statementRest: "Playback vocals, original scores, and visual direction.",
      heroImage: "/images/av-production.jpg",
      heroCaption: "Playback · Scoring · Visual Direction",
      Icon: FilmSlate,
      highlights: [
        {
          title: "Filmfare-caliber playback",
          desc: "Cinema and OTT vocals backed by two nominations",
        },
        {
          title: "Visual direction",
          desc: "Led by Creative Director Sheikh Sarwar Hussaini Shoikot",
        },
      ],
    },
    {
      id: "distribution-promo",
      navLabel: "Distribution & Promotion",
      statementBold: "Every release reaches the audience it was built for.",
      statementRest: "Synchronized global rollouts and sustained discovery.",
      heroImage: "/images/spotify-vinyl-master.jpg",
      heroCaption: "Global Rollouts · Multi-Platform Amplification",
      Icon: GlobeHemisphereWest,
      highlights: [
        {
          title: "Synchronized rollouts",
          desc: "Coordinated drops across YouTube and Spotify",
        },
        {
          title: "Global diaspora reach",
          desc: "Recognized from Asia to Florida, USA",
        },
      ],
    },
  ];

  const jumpToChapter = (idx: number) => {
    setActiveChapter(idx);
    const el = document.getElementById(`chapter-${chapters[idx].id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 1. Scroll-Expanded Intro Stage Image with Larger After-Effects Kinetic Typography */}
      <section className="bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7 overflow-hidden">
        <div className="max-w-[1384px] mx-auto flex flex-col items-center gap-12">
          <div className="max-w-[700px] text-center flex flex-col items-center gap-6">
            <div className="space-y-3">
              <KineticHeadline
                as="h2"
                text="Introducing Mahtim Inc. Ltd."
                className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
              />
              <p className="text-[18px] text-[#484a61] leading-[1.5]">
                Performing arts, Digital Contents, Audio &amp; Visual Production, Distribution and Promotion.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
            >
              Create Magic
            </Link>
          </div>

          <div ref={introImgRef} className="w-full">
            <motion.div
              style={{ scale: introScale, borderRadius: introRadius }}
              className="w-full aspect-video overflow-hidden bg-[#090A0F] border border-[#dfe4ea] relative shadow-[0_24px_64px_rgba(9,10,15,0.12)]"
            >
              <motion.div style={{ scale: introInnerScale }} className="absolute inset-0">
                <Image
                  src="/images/live-stage.jpg"
                  alt="Intimate performing arts stage with Sindoor red lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1384px) 100vw, 1384px"
                />
              </motion.div>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                  "radial-gradient(circle at center, rgba(9,10,15,0.62) 0%, rgba(9,10,15,0.28) 68%, rgba(9,10,15,0.52) 100%)",
                }}
              />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <KineticImageTitle
                    eyebrow="Performing Arts · B2C & B2B"
                    headline="Performing Arts · Digital Contents · Production"
                    subtitle="Four integrated disciplines unified inside one creative house"
                    sizeClass="text-[32px] sm:text-[48px] lg:text-[60px]"
                  />
                </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AssetClass Sticky Tour Row */}
      <section ref={sectionRef} id="services" className="bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto flex flex-col items-center gap-16">
          <div className="max-w-[680px] text-center space-y-3">
            <KineticHeadline
              as="h2"
              text="Every discipline, built to work as one"
              className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
            />
            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              Direct B2C music experiences alongside full-cycle B2B production and promotion.
            </p>
          </div>

          <div className="w-full flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
            <aside className="w-full lg:w-[260px] shrink-0 lg:sticky lg:top-[120px] space-y-6">
              <div className="relative pl-5 flex flex-col gap-1">
                <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#dfe4ea]" />

                {chapters.map((ch, idx) => {
                  const isActive = activeChapter === idx;
                  return (
                    <button
                      type="button"
                      key={ch.id}
                      onClick={() => jumpToChapter(idx)}
                      className={`relative text-left py-2.5 text-[15px] transition-colors ${isActive ? "font-semibold text-[#D91B1B]" : "font-medium text-[#484a61] hover:text-[#090A0F]"
                        }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="ac-tour-indicator"
                          transition={{ type: "spring", stiffness: 360, damping: 32 }}
                          className="absolute -left-5 top-1.5 bottom-1.5 w-[2px] rounded-[1px] bg-[#D91B1B]"
                        />
                      )}
                      <span>{ch.navLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden lg:flex items-center gap-4 p-4 rounded-[12px] border border-[#ededed] bg-[#fafafa]">
                <motion.div style={{ rotate: micOrbitDeg }} className="w-10 h-10 shrink-0">
                  <StudioMicrophoneIcon className="w-full h-full" />
                </motion.div>
                <div className="min-w-0">
                  <div className="text-[12px] font-medium text-[#D91B1B]">Active discipline</div>
                  <div className="text-[14px] font-medium text-[#090A0F] truncate">
                    {chapters[activeChapter].navLabel}
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex-1 space-y-24 lg:space-y-28 w-full">
              {chapters.map((ch, idx) => {
                const Icon = ch.Icon;
                return (
                  <motion.div
                    key={ch.id}
                    id={`chapter-${ch.id}`}
                    onViewportEnter={() => setActiveChapter(idx)}
                    viewport={{ amount: 0.45 }}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="scroll-mt-32 space-y-6"
                  >
                    <div className="space-y-2 max-w-[660px]">
                      <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#D91B1B]">
                        <Icon weight="regular" className="w-4 h-4" />
                        <span>{ch.navLabel}</span>
                      </div>
                      <h3 className="ac-display text-[24px] sm:text-[32px] font-medium leading-[1.2] text-[#484a61]">
                        <strong className="font-semibold text-[#090A0F]">{ch.statementBold}</strong>{" "}
                        {ch.statementRest}
                      </h3>
                    </div>

                    <div className="relative h-[300px] sm:h-[380px] rounded-[16px] overflow-hidden bg-[#090A0F] border border-[#dfe4ea] group">
                      <Image
                        src={ch.heroImage}
                        alt={ch.navLabel}
                        fill
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 65vw"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(9,10,15,0.06) 35%, rgba(16,4,4,0.82) 100%)",
                        }}
                      />
                      <motion.div
                        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                        whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 text-white"
                      >
                        <span className="ac-display text-[17px] sm:text-[20px] font-medium">
                          {ch.heroCaption}
                        </span>
                        <Link
                          href="/contact"
                          aria-label={`Inquire about ${ch.navLabel}`}
                          className="w-10 h-10 rounded-full bg-[#D91B1B] text-white flex items-center justify-center shrink-0 hover:bg-[#B21111] transition-colors"
                        >
                          <ArrowUpRight weight="bold" className="w-4 h-4" />
                        </Link>
                      </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                      {ch.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="space-y-1">
                          <h4 className="ac-display text-[18px] sm:text-[20px] font-medium leading-[1.3] text-[#090A0F]">
                            {h.title}
                          </h4>
                          <p className="text-[14px] text-[#484a61] leading-[1.5]">{h.desc}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Lower-layer non-scrollable stationary video section that sits pinned while white sheets scroll over its upper side */
export function MahtimStickyVideoStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Retry once user interacts if strict policy blocks initial autoplay
      });
    }
  }, []);

  return (
    <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#090A0F] z-0">
      {/* Edge-to-edge fullscreen background video positioned clear of the sticky navbar */}
      <div className="absolute inset-0 pt-16 lg:pt-[104px]">
        <video
          ref={videoRef}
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
          className="w-full h-full object-cover opacity-[0.88]"
        />
      </div>

      {/* Subtle localized center halo solely behind typography so video remains vivid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 62% 44% at 50% 54%, rgba(9,10,15,0.44) 0%, rgba(9,10,15,0.14) 65%, transparent 100%)",
        }}
      />

      {/* Centered text properly overlaid across middle of video below navbar */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none pt-16 lg:pt-[104px]">
        <KineticImageTitle
          eyebrow="Magic, in the Making"
          headline="Every story we tell is a doorway into uncharted territory"
          subtitle="Performing arts, digital soundtracks, and full-cycle B2B production under one creative house."
          sizeClass="text-[30px] sm:text-[46px] lg:text-[54px]"
        />
      </div>
    </div>
  );
}
