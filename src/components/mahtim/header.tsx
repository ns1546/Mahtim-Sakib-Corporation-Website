"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CaretDown,
  ArrowUpRight,
  MicrophoneStage,
  Waveform,
  FilmSlate,
  GlobeHemisphereWest,
  YoutubeLogo,
  SpotifyLogo,
  UsersThree,
  Trophy,
  ChatCircleText,
} from "@phosphor-icons/react";
import { MahtimLogoMark } from "./svgs";
import { MAHTIM_EASE, ReadingProgressBar } from "./motion-primitives";

type MenuKey = "services" | "portfolio" | "studio" | null;

export function MahtimHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [utilityOpen, setUtilityOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      onMouseLeave={() => {
        setOpenMenu(null);
        setUtilityOpen(false);
      }}
      className="sticky top-0 z-40 border-b border-[#ededed]"
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <ReadingProgressBar />

      {/* Top Paddle Utility Strip (Desktop) */}
      <div className="hidden lg:block border-b border-[#f3f4f6] bg-[#fafafa]">
        <div className="max-w-[1384px] mx-auto px-6 sm:px-7 h-9 flex items-center justify-between text-[12px] text-[#52525B]">
          <span>
            Magic, in the Making
          </span>
          <div className="flex items-center gap-6">
            <Link href="/awards#news" className="hover:text-[#090A0F] transition-colors">
              Dispatches
            </Link>
            <Link href="/contact#faq" className="hover:text-[#090A0F] transition-colors">
              FAQs
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setUtilityOpen(true)}
              onMouseLeave={() => setUtilityOpen(false)}
            >
              <button
                type="button"
                onClick={() => setUtilityOpen((v) => !v)}
                className="flex items-center gap-1 font-medium text-[#090A0F] hover:text-[#D91B1B] transition-colors"
              >
                <span>Direct Channels</span>
                <CaretDown weight="regular" className="w-3 h-3" />
              </button>

              <AnimatePresence>
                {utilityOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: MAHTIM_EASE }}
                    className="absolute right-0 top-[calc(100%+6px)] w-64 rounded-[16px] bg-white border border-[#ededed] p-4 shadow-[0_14px_40px_rgba(9,10,15,0.08)] space-y-2.5 z-50"
                  >
                    <a
                      href="https://www.youtube.com/@MahtimOfficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[13px] text-[#090A0F] hover:text-[#D91B1B]"
                    >
                      <span>YouTube · @MahtimOfficial</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.youtube.com/@MahtimOntheMic"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[13px] text-[#090A0F] hover:text-[#D91B1B]"
                    >
                      <span>YouTube · @MahtimOntheMic</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[13px] text-[#090A0F] hover:text-[#D91B1B]"
                    >
                      <span>Spotify Artist Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <div className="pt-2 border-t border-[#ededed] text-[12px] text-[#52525B]">
                      contact@mahtiminc.com
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Main Paddle Navigation Bar */}
      <div className="max-w-[1384px] mx-auto px-6 sm:px-7 relative">
        <div className="h-[68px] flex items-center justify-between gap-6">
          {/* Left: Brand + Paddle Mega-Menu Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/"
              onClick={(e) => {
                setOpenMenu(null);
                setMobileMenuOpen(false);
                if (pathname === "/") {
                  e.preventDefault();
                  if (window.location.hash) {
                    window.history.replaceState(null, "", "/");
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2.5 shrink-0"
            >
              <MahtimLogoMark className="w-8 h-8" />
              <span className="ac-display text-[17px] font-medium text-[#090A0F]">
                Mahtim Inc. Ltd.
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1 text-[14px] font-medium text-[#090A0F]">
              {/* Services Mega Menu */}
              <button
                type="button"
                onMouseEnter={() => setOpenMenu("services")}
                onClick={() => setOpenMenu((m) => (m === "services" ? null : "services"))}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                  pathname.startsWith("/services") || openMenu === "services"
                    ? "text-[#D91B1B]"
                    : "text-[#090A0F] hover:text-[#D91B1B]"
                }`}
              >
                <span>Services</span>
                <CaretDown
                  weight="regular"
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Portfolio Mega Menu (like Paddle Solutions) */}
              <button
                type="button"
                onMouseEnter={() => setOpenMenu("portfolio")}
                onClick={() => setOpenMenu((m) => (m === "portfolio" ? null : "portfolio"))}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                  pathname.startsWith("/portfolio") || openMenu === "portfolio"
                    ? "text-[#D91B1B]"
                    : "text-[#090A0F] hover:text-[#D91B1B]"
                }`}
              >
                <span>Portfolio</span>
                <CaretDown
                  weight="regular"
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openMenu === "portfolio" ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Direct Paddle-style flat links */}
              <Link
                href="/about"
                onMouseEnter={() => setOpenMenu(null)}
                className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  pathname === "/about" ? "text-[#D91B1B]" : "text-[#090A0F] hover:text-[#D91B1B]"
                }`}
              >
                About
              </Link>

              <Link
                href="/awards"
                onMouseEnter={() => setOpenMenu(null)}
                className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                  pathname === "/awards" ? "text-[#D91B1B]" : "text-[#090A0F] hover:text-[#D91B1B]"
                }`}
              >
                Awards
              </Link>

              {/* Studio & People Mega Menu (like Paddle Resources) */}
              <button
                type="button"
                onMouseEnter={() => setOpenMenu("studio")}
                onClick={() => setOpenMenu((m) => (m === "studio" ? null : "studio"))}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors ${
                  pathname === "/team" || pathname === "/contact" || openMenu === "studio"
                    ? "text-[#D91B1B]"
                    : "text-[#090A0F] hover:text-[#D91B1B]"
                }`}
              >
                <span>Studio</span>
                <CaretDown
                  weight="regular"
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    openMenu === "studio" ? "rotate-180" : ""
                  }`}
                />
              </button>
            </nav>
          </div>

          {/* Right: Paddle-Style Action Pair */}
          <div className="flex items-center gap-3">
            <Link
              href="/portfolio"
              className="hidden sm:inline-flex items-center justify-center h-[40px] px-5 rounded-full border border-[#dfe4ea] bg-white text-[#090A0F] text-[14px] font-medium hover:bg-[#f6f7f9] transition-colors whitespace-nowrap"
            >
              Listen &amp; Watch
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-[40px] px-5 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors whitespace-nowrap active:scale-[0.98]"
            >
              Create Magic
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden relative w-10 h-10 rounded-full border border-[#dfe4ea] flex items-center justify-center"
            >
              <span
                className={`absolute w-4 h-[1.5px] bg-[#090A0F] transition-[transform,opacity] duration-200 ${
                  mobileMenuOpen ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.5px] bg-[#090A0F] transition-opacity duration-150 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute w-4 h-[1.5px] bg-[#090A0F] transition-[transform,opacity] duration-200 ${
                  mobileMenuOpen ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Paddle-Style Full-Width Desktop Mega-Menu Panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: MAHTIM_EASE }}
              className="hidden lg:block absolute left-6 right-6 top-[calc(100%+4px)] rounded-[20px] bg-white border border-[#ededed] p-8 shadow-[0_24px_60px_rgba(9,10,15,0.1)] z-50"
            >
              {openMenu === "services" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 grid grid-cols-2 gap-4">
                    {[
                      {
                        title: "Performing Arts",
                        desc: "Headlining concert appearances, acoustic unplugged showcases, and B2B galas.",
                        href: "/services#performing-arts",
                        Icon: MicrophoneStage,
                      },
                      {
                        title: "Digital Contents",
                        desc: "Direct music videos and vocal series across @MahtimOfficial and @MahtimOntheMic.",
                        href: "/services#digital-contents",
                        Icon: Waveform,
                      },
                      {
                        title: "Audio & Visual Production",
                        desc: "Filmfare-caliber playback singing, original scoring, and visual narrative direction.",
                        href: "/services#av-production",
                        Icon: FilmSlate,
                      },
                      {
                        title: "Distribution & Promotion",
                        desc: "Synchronized multi-platform release campaigns on Spotify, YouTube, and diaspora press.",
                        href: "/services#distribution-promo",
                        Icon: GlobeHemisphereWest,
                      },
                    ].map((item) => {
                      const Icon = item.Icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="p-4 rounded-[12px] hover:bg-[#FAF8F6] transition-colors flex items-start gap-3.5 group"
                        >
                          <div className="w-9 h-9 rounded-lg bg-[#FCEBEB] flex items-center justify-center shrink-0">
                            <Icon weight="regular" className="w-4 h-4 text-[#D91B1B]" />
                          </div>
                          <div>
                            <div className="text-[14px] font-semibold text-[#090A0F] group-hover:text-[#D91B1B] transition-colors">
                              {item.title}
                            </div>
                            <p className="text-[12px] text-[#52525B] mt-1 leading-[1.45]">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="col-span-4 rounded-[14px] bg-[#141312] text-white p-6 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="text-[12px] text-[#FCEBEB] font-medium">Full-cycle capabilities</div>
                      <div className="ac-display text-[20px] font-medium leading-[1.25]">
                        Serving both B2C listeners and B2B partners
                      </div>
                      <p className="text-[13px] text-white/75 leading-[1.5]">
                        Explore deliverables, stage riders, and NDA production workflows.
                      </p>
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-white hover:text-[#FCEBEB] mt-4"
                    >
                      <span>View all services</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D91B1B]" />
                    </Link>
                  </div>
                </div>
              )}

              {openMenu === "portfolio" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 space-y-3 border-r border-[#ededed] pr-6">
                    <div className="text-[12px] font-semibold text-[#6B7280]">By audience</div>
                    <div className="space-y-1.5">
                      <Link
                        href="/portfolio"
                        onClick={() => setOpenMenu(null)}
                        className="block p-2.5 rounded-lg hover:bg-[#FAF8F6] text-[14px] font-medium text-[#090A0F]"
                      >
                        For Listeners (B2C) — Streaming &amp; Stage
                      </Link>
                      <Link
                        href="/portfolio#commissions"
                        onClick={() => setOpenMenu(null)}
                        className="block p-2.5 rounded-lg hover:bg-[#FAF8F6] text-[14px] font-medium text-[#090A0F]"
                      >
                        For Brands &amp; Studios (B2B) — Commissions
                      </Link>
                    </div>
                  </div>

                  <div className="col-span-4 space-y-3 border-r border-[#ededed] pr-6">
                    <div className="text-[12px] font-semibold text-[#6B7280]">Official channels</div>
                    <div className="space-y-2">
                      <a
                        href="https://www.youtube.com/@MahtimOfficial"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#FAF8F6] text-[14px] text-[#090A0F]"
                      >
                        <YoutubeLogo className="w-4 h-4 text-[#D91B1B]" />
                        <span>@MahtimOfficial</span>
                      </a>
                      <a
                        href="https://www.youtube.com/@MahtimOntheMic"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#FAF8F6] text-[14px] text-[#090A0F]"
                      >
                        <YoutubeLogo className="w-4 h-4 text-[#D91B1B]" />
                        <span>@MahtimOntheMic</span>
                      </a>
                      <a
                        href="https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-[#FAF8F6] text-[14px] text-[#090A0F]"
                      >
                        <SpotifyLogo className="w-4 h-4 text-[#D91B1B]" />
                        <span>Spotify Verified Artist</span>
                      </a>
                    </div>
                  </div>

                  <div className="col-span-4 rounded-[14px] bg-[#FAF8F6] border border-[#E6E2DC] p-5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="text-[12px] font-semibold text-[#D91B1B]">Spotlight</div>
                      <div className="ac-display text-[18px] font-medium text-[#090A0F]">
                        4&times; Best Singer &amp; 2&times; Filmfare Nominee
                      </div>
                      <p className="text-[13px] text-[#52525B]">
                        Eight years of original soundtracks, OTT hits, and live performances.
                      </p>
                    </div>
                    <Link
                      href="/portfolio"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#D91B1B] mt-4"
                    >
                      <span>Explore Portfolio Hub</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}

              {openMenu === "studio" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8 grid grid-cols-3 gap-4">
                    <Link
                      href="/team"
                      onClick={() => setOpenMenu(null)}
                      className="p-4 rounded-[12px] hover:bg-[#FAF8F6] transition-colors space-y-2"
                    >
                      <UsersThree className="w-5 h-5 text-[#D91B1B]" />
                      <div className="text-[14px] font-semibold text-[#090A0F]">Leadership &amp; Team</div>
                      <p className="text-[12px] text-[#52525B]">
                        Direct directory from Founder &amp; CEO to Admin &amp; Creative Director.
                      </p>
                    </Link>
                    <Link
                      href="/awards"
                      onClick={() => setOpenMenu(null)}
                      className="p-4 rounded-[12px] hover:bg-[#FAF8F6] transition-colors space-y-2"
                    >
                      <Trophy className="w-5 h-5 text-[#D91B1B]" />
                      <div className="text-[14px] font-semibold text-[#090A0F]">Awards &amp; News</div>
                      <p className="text-[12px] text-[#52525B]">
                        All 8 honors (2020–2026) and December 5th launch dispatches.
                      </p>
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setOpenMenu(null)}
                      className="p-4 rounded-[12px] hover:bg-[#FAF8F6] transition-colors space-y-2"
                    >
                      <ChatCircleText className="w-5 h-5 text-[#D91B1B]" />
                      <div className="text-[14px] font-semibold text-[#090A0F]">Bookings &amp; FAQs</div>
                      <p className="text-[12px] text-[#52525B]">
                        Start a brief, review engagement tracks, and contact contact@mahtiminc.com.
                      </p>
                    </Link>
                  </div>

                  <div className="col-span-4 rounded-[14px] bg-[#f6f7f9] border border-[#ededed] p-5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="text-[12px] font-medium text-[#52525B]">Executive Desk</div>
                      <div className="ac-display text-[17px] font-medium text-[#090A0F]">
                        contact@mahtiminc.com
                      </div>
                      <p className="text-[12px] text-[#52525B]">
                        Physical studio location kept confidential per company policy.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#D91B1B] mt-3"
                    >
                      <span>Open brief form</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: MAHTIM_EASE }}
            className="lg:hidden bg-white border-b border-[#dfe4ea] px-6 py-5 space-y-2"
          >
            {[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "About", href: "/about" },
              { label: "Awards & News", href: "/awards" },
              { label: "Team", href: "/team" },
              { label: "Contact & FAQ", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2.5 text-[15px] font-medium border-b border-[#f1f2f6] ${
                  pathname === item.href ? "text-[#D91B1B]" : "text-[#090A0F]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3 flex gap-3">
              <Link
                href="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 h-[44px] rounded-full border border-[#dfe4ea] flex items-center justify-center text-[14px] font-medium text-[#090A0F]"
              >
                Listen &amp; Watch
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 h-[44px] rounded-full bg-[#D91B1B] flex items-center justify-center text-[14px] font-medium text-white"
              >
                Create Magic
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
