"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CaretDown } from "@phosphor-icons/react";
import { KineticHeadline, MAHTIM_EASE } from "./motion-primitives";
import { GuidedContactForm, type InquiryTrack } from "./guided-contact-form";

const EASE = MAHTIM_EASE;

export function MahtimContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [inquiryTrack, setInquiryTrack] = useState<InquiryTrack>("b2b");
  const [formResetTick, setFormResetTick] = useState(0);

  const engagementTiers = [
    {
      name: "Performing Arts",
      subtitle: "Live concerts, festivals & curated stage galas",
      priceLabel: "B2C & B2B",
      priceNote: "Live Stage",
      features: [
        "National & international appearances",
        "Acoustic unplugged vocal sets",
        "Full audio rider & soundcheck alignment",
        "Coordinated by Admin / PS to CEO",
      ],
      featured: false,
      track: "performing" as const,
    },
    {
      name: "Full-Cycle Production",
      subtitle: "Audio, visual filmmaking, distribution & promotion",
      priceLabel: "B2B Studio",
      priceNote: "Most Requested",
      features: [
        "Filmfare-caliber playback singing & scoring",
        "Music video & visual narrative direction",
        "Multi-platform digital release distribution",
        "NDA-ready confidential studio operations",
      ],
      featured: true,
      track: "b2b" as const,
    },
    {
      name: "Digital & Sync",
      subtitle: "Streaming catalog, licensing & creative features",
      priceLabel: "Catalog",
      priceNote: "Sync & Media",
      features: [
        "@MahtimOfficial & @MahtimOntheMic features",
        "OTT & cinema soundtrack licensing",
        "Social campaign & brand integrations",
        "Direct Creative Director alignment",
      ],
      featured: false,
      track: "collab" as const,
    },
  ];

  const faqs = [
    {
      q: "What does Mahtim Inc. Ltd. do?",
      a: "Mahtim Inc. Ltd. specializes in Performing Arts, Digital Contents, Audio and Visual Content Production, Distribution, and Promotion, guided by our tagline: Magic, in the Making.",
    },
    {
      q: "Does Mahtim Inc. Ltd. serve both listeners (B2C) and brands (B2B)?",
      a: "Yes. We serve B2C audiences directly through Performing Arts and Digital Contents on YouTube (@MahtimOfficial, @MahtimOntheMic) and Spotify, while partnering B2B with film houses, OTT platforms, and brands for Audio & Visual Production and Promotion.",
    },
    {
      q: "Why is the company's physical location not listed on the website?",
      a: "Per company privacy policy, our physical office and studio address is intentionally kept undisclosed publicly. All official inquiries, bookings, and B2B contracts route securely through contact@mahtiminc.com.",
    },
    {
      q: "How can I listen to Mahtim Shakib's releases?",
      a: "Stream directly via our official YouTube channels (@MahtimOfficial and @MahtimOntheMic) and our verified Spotify artist profile, or follow updates on Facebook and Instagram.",
    },
    {
      q: "Who leads Mahtim Inc. Ltd. and handles bookings?",
      a: "Mahtim Shakib Rahman serves as Founder & CEO, Sheikh Sarwar Hussaini Shoikot as Creative Director, Mehedi Hasan Munshi as Admin | PS to CEO (primary booking & executive desk), and Mohammad Firoz as Chauffeur.",
    },
    {
      q: "What awards and nominations has Mahtim Shakib received?",
      a: "Four Best Singer awards—Blender's Choice–The Daily Star OTT & Digital Content Awards (2023, 2024, 2025) and Bangladesh Achievers' Award 2026 (Jury)—plus two Filmfare Best Playback Singer nominations (2022, 2024), Asian Fair Awards 2020, and Bangladesh Association of Florida, USA recognition.",
    },
  ];

  return (
    <>
      {/* 1. AssetClass 3-Column Tier Geometry + FAQ Rows */}
      <section className="bg-white text-[#090A0F] py-24 lg:py-28 px-6 sm:px-7">
        <div className="max-w-[1384px] mx-auto space-y-24">
          {/* 3-Column Collaboration Cards */}
          <div>
            <div className="max-w-[660px] mx-auto text-center space-y-3 mb-12">
              <KineticHeadline
                as="h2"
                text="Simple & transparent collaboration"
                className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-[#090A0F]"
              />
              <p className="text-[18px] text-[#484a61] leading-[1.5]">
                Choose the track that fits your audience event or commercial production brief.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {engagementTiers.map((tier, idx) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: false, amount: 0.25 }}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                  className={`group rounded-[16px] p-7 border flex flex-col justify-between min-h-[420px] transition-colors duration-300 ${
                    tier.featured
                      ? "bg-[#141312] text-white border-[#141312] hover:border-[#D91B1B]/60 shadow-[0_18px_46px_rgba(9,10,15,0.16)]"
                      : "bg-white text-[#090A0F] border-[#ededed] hover:border-[#D91B1B]/50 hover:shadow-[0_14px_38px_rgba(9,10,15,0.06)]"
                  }`}
                >
                  <div className="space-y-6">
                    <div className="space-y-2 overflow-hidden">
                      <motion.h3
                        initial={{ y: "100%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: false, amount: 0.35 }}
                        transition={{ duration: 0.5, delay: idx * 0.08 + 0.05, ease: EASE }}
                        className={`ac-display text-[22px] font-medium ${tier.featured ? "text-white" : "text-[#090A0F]"}`}
                      >
                        {tier.name}
                      </motion.h3>
                      <p className={`text-[14px] leading-[1.5] ${tier.featured ? "text-white/75" : "text-[#484a61]"}`}>
                        {tier.subtitle}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-baseline gap-2.5 overflow-hidden">
                        <motion.span
                          initial={{ y: "100%", opacity: 0 }}
                          whileInView={{ y: "0%", opacity: 1 }}
                          viewport={{ once: false, amount: 0.35 }}
                          transition={{ duration: 0.5, delay: idx * 0.08 + 0.1, ease: EASE }}
                          className={`ac-display text-[26px] font-medium ${tier.featured ? "text-white" : "text-[#090A0F]"}`}
                        >
                          {tier.priceLabel}
                        </motion.span>
                        <span className={`text-[13px] font-medium ${tier.featured ? "text-[#FCEBEB]" : "text-[#D91B1B]"}`}>
                          {tier.priceNote}
                        </span>
                      </div>

                      {/* After-Effects Hairline Wipe Separator */}
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: false, amount: 0.35 }}
                        transition={{ duration: 0.65, delay: idx * 0.08 + 0.15, ease: EASE }}
                        className={`h-[1px] origin-left ${tier.featured ? "bg-white/15" : "bg-[#ededed] group-hover:bg-[#D91B1B]/35 transition-colors"}`}
                      />
                    </div>

                    <div className="space-y-3 pt-1">
                      {tier.features.map((feat, fIdx) => (
                        <motion.div
                          key={fIdx}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false, amount: 0.3 }}
                          transition={{
                            duration: 0.4,
                            delay: idx * 0.08 + 0.18 + fIdx * 0.06,
                            ease: EASE,
                          }}
                          className="flex items-start gap-2.5 text-[14px]"
                        >
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: false, amount: 0.3 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 22,
                              delay: idx * 0.08 + 0.2 + fIdx * 0.06,
                            }}
                            className="shrink-0 mt-0.5"
                          >
                            <Check weight="bold" className="w-4 h-4 text-[#D91B1B]" />
                          </motion.span>
                          <span className={tier.featured ? "text-white/90" : "text-[#333333]"}>{feat}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8">
                    <motion.a
                      href="#contact"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        setInquiryTrack(tier.track);
                        setFormResetTick((n) => n + 1);
                      }}
                      className={`w-full h-[44px] rounded-full font-medium text-[14px] flex items-center justify-center transition-colors ${
                        tier.featured
                          ? "bg-[#D91B1B] hover:bg-[#B21111] text-white"
                          : "bg-white hover:bg-[#f6f7f9] text-[#090A0F] border border-[#dfe4ea] group-hover:border-[#D91B1B]"
                      }`}
                    >
                      Create Magic
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AssetClass FAQ Rows */}
          <div id="faq" className="max-w-[1120px] mx-auto space-y-10">
            <h2 className="ac-display text-[32px] sm:text-[40px] font-medium leading-[1.15] text-center text-[#090A0F]">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-[#ededed] border-y border-[#ededed]">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <h3 className="text-[17px] font-medium text-[#090A0F]">{item.q}</h3>
                      <CaretDown
                        weight="regular"
                        className={`w-5 h-5 text-[#52525B] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#D91B1B]" : ""
                          }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="pb-6 text-[15px] text-[#52525B] leading-[1.6] max-w-[880px]"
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
        </div>
      </section>

      {/* 2. Dark CTA Banner + PayPal Segmented Inquiry Gateway */}
      <section id="contact" className="px-6 sm:px-7 pb-20 bg-white">
        <div className="max-w-[1384px] mx-auto relative rounded-[24px] overflow-hidden bg-[#141312] text-white min-h-[460px] p-8 sm:p-14">
          <Image
            src="/images/live-stage.jpg"
            alt="Stage backdrop"
            fill
            className="object-cover opacity-35"
            sizes="1384px"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(14,13,12,0.92) 25%, rgba(25,4,4,0.82) 100%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <KineticHeadline
                as="h2"
                text="Let's create magic together"
                className="text-[32px] sm:text-[40px] font-medium leading-[1.15] text-white"
              />
              <p className="text-[17px] text-white/80 leading-[1.55]">
                Commission an original soundtrack, book a live performance, or connect directly with our executive desk.
              </p>

              <div className="pt-2 space-y-2">
                <div className="ac-mono text-[12px] text-white/65">
                  Official email
                </div>
                <a
                  href="mailto:contact@mahtiminc.com"
                  className="text-[18px] font-medium text-white hover:text-[#FCEBEB] transition-colors block"
                >
                  contact@mahtiminc.com
                </a>
                <p className="text-[13px] text-white/70">
                  Company location undisclosed publicly per studio privacy policy.
                </p>
              </div>
            </div>

            {/* PayPal Segmented Form with After-Effects Continuous Step Guidance */}
            <div className="lg:col-span-7 rounded-[16px] bg-white text-[#090A0F] p-6 sm:p-8">
              <GuidedContactForm
                idPrefix="mahtim"
                layoutId="ac-contact-track"
                track={inquiryTrack}
                onTrackChange={setInquiryTrack}
                resetSignal={formResetTick}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
