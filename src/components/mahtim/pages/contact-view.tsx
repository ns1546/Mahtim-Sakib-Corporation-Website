"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CaretDown, ShieldCheck } from "@phosphor-icons/react";
import { MahtimPageShell } from "../page-shell";
import { KineticHeadline, MAHTIM_EASE } from "../motion-primitives";
import { GuidedContactForm } from "../guided-contact-form";

export function ContactPageView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const tiers = [
    {
      name: "Performing Arts",
      audience: "B2C & B2B",
      desc: "Concerts, unplugged showcases, and corporate galas",
      items: [
        "National & international appearances",
        "Acoustic microphone-first sets",
        "Complete stage audio rider oversight",
      ],
    },
    {
      name: "Full-Cycle Production",
      audience: "B2B Studio",
      featured: true,
      desc: "Audio scoring, playback vocals & visual filmmaking",
      items: [
        "Filmfare-caliber playback & songwriting",
        "Creative direction by Sheikh Sarwar Hussaini Shoikot",
        "Confidential NDA studio execution",
      ],
    },
    {
      name: "Distribution & Sync",
      audience: "Global Catalog",
      desc: "Streaming drops, campaign promo & licensing",
      items: [
        "YouTube (@MahtimOfficial / @MahtimOntheMic)",
        "Verified Spotify artist release engineering",
        "Direct press & diaspora promotion",
      ],
    },
  ];

  const faqs = [
    {
      q: "What does Mahtim Inc. Ltd. specialize in?",
      a: "Performing Arts, Digital Contents, Audio and Visual Content Production, Distribution, and Promotion—guided by Magic, in the Making.",
    },
    {
      q: "Does the company accept both consumer (B2C) and corporate (B2B) work?",
      a: "Yes. We engage B2C listeners via concerts and @MahtimOfficial / @MahtimOntheMic / Spotify, while partnering B2B with brands, film houses, and OTT studios.",
    },
    {
      q: "Why is no physical office address displayed?",
      a: "Per company privacy policy, physical studio coordinates are undisclosed publicly. All authentic communications route through contact@mahtiminc.com under Admin oversight.",
    },
    {
      q: "Who handles bookings and B2B production coordination?",
      a: "Inquiries sent to contact@mahtiminc.com are coordinated by Mehedi Hasan Munshi (Admin | PS to CEO) alongside Creative Director Sheikh Sarwar Hussaini Shoikot.",
    },
    {
      q: "What honors validate Mahtim Shakib's catalog?",
      a: "Four Best Singer awards (Daily Star OTT 2023, 2024, 2025; Bangladesh Achievers' Award 2026 Jury), two Filmfare Best Playback Singer nominations (2022, 2024), Asian Fair Awards 2020, and Bangladesh Association of Florida, USA recognition.",
    },
  ];

  return (
    <MahtimPageShell>
      {/* 1. Split Intake Gateway (PayPal & AssetClass Synthesis) */}
      <section className="bg-[#FAF8F6] text-[#090A0F] pt-14 pb-20 lg:pt-20 lg:pb-24 px-6 sm:px-7 border-b border-[#E6E2DC]">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#484a61]">
              <Link href="/" className="hover:text-[#D91B1B] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#D91B1B]">Contact</span>
            </div>

            <KineticHeadline
              as="h1"
              immediate
              text="Let's create magic"
              accentText="together"
              className="text-[40px] sm:text-[52px] font-medium leading-[1.1] text-[#090A0F]"
            />

            <p className="text-[18px] text-[#484a61] leading-[1.5]">
              Submit a performing arts booking, audio-visual production brief, or media inquiry directly to our executive desk.
            </p>

            <div className="rounded-[16px] bg-white border border-[#E6E2DC] p-6 space-y-4">
              <div className="text-[12px] text-[#484a61]">Official Correspondence</div>
              <a
                href="mailto:contact@mahtiminc.com"
                className="ac-display text-[20px] font-medium text-[#090A0F] hover:text-[#D91B1B] transition-colors block"
              >
                contact@mahtiminc.com
              </a>
              <div className="pt-3 border-t border-[#ededed] flex items-start gap-2.5 text-[13px] text-[#484a61]">
                <ShieldCheck className="w-4 h-4 text-[#D91B1B] shrink-0 mt-0.5" />
                <span>
                  Company physical location undisclosed publicly per studio privacy policy.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[20px] bg-white border border-[#E6E2DC] p-7 sm:p-10 shadow-[0_14px_40px_rgba(9,10,15,0.05)]">
            <GuidedContactForm idPrefix="pg" layoutId="contact-page-track" />
          </div>
        </div>
      </section>

      {/* 2. Three Engagement Tracks with Staggered AE Reveals */}
      <section className="bg-white py-20 lg:py-24 px-6 sm:px-7 border-b border-[#ededed]">
        <div className="max-w-[1384px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiers.map((tier, idx) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: false, amount: 0.25 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: MAHTIM_EASE }}
              className={`rounded-[16px] p-8 border flex flex-col justify-between gap-6 transition-colors duration-300 ${
                tier.featured
                  ? "bg-[#141312] text-white border-white/10 hover:border-[#D91B1B]/60"
                  : "bg-[#fafafa] text-[#090A0F] border-[#ededed] hover:border-[#D91B1B]/50"
              }`}
            >
              <div className="space-y-3">
                <div className={`text-[12px] font-medium ${tier.featured ? "text-[#FCEBEB]" : "text-[#D91B1B]"}`}>
                  {tier.audience}
                </div>
                <h2 className="ac-display text-[24px] font-medium leading-[1.2]">{tier.name}</h2>
                <p className={`text-[14px] ${tier.featured ? "text-white/75" : "text-[#484a61]"}`}>
                  {tier.desc}
                </p>
              </div>
              <ul className="space-y-2.5 text-[14px] pt-4 border-t border-current/10">
                {tier.items.map((item, fIdx) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.08 + 0.14 + fIdx * 0.06,
                      ease: MAHTIM_EASE,
                    }}
                    className="flex items-start gap-2.5"
                  >
                    <Check weight="bold" className="w-4 h-4 text-[#D91B1B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Dedicated FAQ Index */}
      <section id="faq" className="bg-white py-20 lg:py-24 px-6 sm:px-7">
        <div className="max-w-[1040px] mx-auto space-y-8">
          <h2 className="ac-display text-[32px] font-medium text-[#090A0F]">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-[#ededed] border-y border-[#ededed]">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4"
                  >
                    <h3 className="text-[17px] font-medium text-[#090A0F]">{item.q}</h3>
                    <CaretDown
                      className={`w-5 h-5 text-[#484a61] transition-transform duration-200 shrink-0 ${
                        isOpen ? "rotate-180 text-[#D91B1B]" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: MAHTIM_EASE }}
                        className="pb-5 text-[15px] text-[#484a61] leading-[1.6] max-w-[840px]"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </MahtimPageShell>
  );
}
