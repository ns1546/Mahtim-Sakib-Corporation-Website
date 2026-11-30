"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  ArrowDown,
} from "@phosphor-icons/react";
import { MAHTIM_EASE } from "./motion-primitives";

export type InquiryTrack = "b2b" | "performing" | "collab";

interface GuidedContactFormProps {
  idPrefix: string;
  layoutId: string;
  track?: InquiryTrack;
  onTrackChange?: (track: InquiryTrack) => void;
  resetSignal?: number;
  className?: string;
}

const TRACK_CONFIG: Record<
  InquiryTrack,
  {
    label: string;
    title: string;
    hint: string;
    tag: string;
    examples: {
      name: string[];
      email: string[];
      brief: string[];
    };
    chips: { label: string; template: string }[];
  }
> = {
  b2b: {
    label: "B2B Production",
    title: "B2B Production, Distribution & Promotion",
    hint: "For film soundtracks, commercial audio/visual campaigns, and brand partnerships.",
    tag: "Enterprise & Media Track",
    examples: {
      name: [
        "e.g., Red Dot Entertainment",
        "e.g., Hoichoi Originals Production Desk",
        "e.g., Apex Footwear Brand Media Desk",
        "e.g., Bengal Motion Pictures Ltd.",
      ],
      email: [
        "e.g., productions@reddotent.com",
        "e.g., commissioning@hoichoi.tv",
        "e.g., media@studiobangla.com",
      ],
      brief: [
        "e.g., Original playback track and background score for a feature film releasing Q4 2026...",
        "e.g., Full-cycle audio & music video direction for nationwide brand campaign launch...",
        "e.g., Dual vocal duet release with digital distribution across Spotify and YouTube...",
      ],
    },
    chips: [
      {
        label: "+ Film / OTT Soundtrack",
        template:
          "Project: Film / OTT Original Soundtrack\nTarget Window: Autumn 2026\nDeliverables: Playback vocals, composition & master mix",
      },
      {
        label: "+ Brand AV Campaign",
        template:
          "Project: Brand Audio-Visual Campaign\nTarget Launch: 2026 Brand Season\nScope: Original score + visual direction & promotion",
      },
      {
        label: "+ Digital Release Rollout",
        template:
          "Project: Multi-Platform Release & Promotion\nPlatforms: YouTube, Spotify & OTT\nTimeline: 6-8 weeks",
      },
    ],
  },
  performing: {
    label: "Live Stage",
    title: "Performing Arts & Live Booking",
    hint: "For concerts, festivals, private acoustic galas, and international appearances.",
    tag: "Live Stage Track",
    examples: {
      name: [
        "e.g., Bengal Cultural Society of USA",
        "e.g., Dhaka University Central Alumni Gala",
        "e.g., London Asian Music Festival 2026",
        "e.g., Grand Hyatt Corporate Gala Committee",
      ],
      email: [
        "e.g., events@bengalculture.org",
        "e.g., booking@londonasianfest.co.uk",
        "e.g., gala@corporateaffairs.com",
      ],
      brief: [
        "e.g., Headlining 90-minute live unplugged vocal set with 4-piece acoustic ensemble...",
        "e.g., 2-city North America concert tour appearance in New York & Toronto...",
        "e.g., Opening musical performance for national industry award ceremony...",
      ],
    },
    chips: [
      {
        label: "+ Concert / Festival Headliner",
        template:
          "Event Type: Live Concert / Cultural Festival\nCity & Venue: [City]\nPreferred Date: [Date] · Expected Audience: 2,500+",
      },
      {
        label: "+ Acoustic Unplugged Gala",
        template:
          "Event Type: Curated Acoustic / Unplugged Showcase\nDate: [Date]\nSet Duration: 75 mins with full acoustic soundcheck",
      },
      {
        label: "+ International Tour Appearance",
        template:
          "Event Type: International Appearance / Community Gala\nCountry & Dates: [Location / Dates]\nOrganizer Contact Ready",
      },
    ],
  },
  collab: {
    label: "Collaboration",
    title: "Creative Collaboration & Press",
    hint: "For artists, songwriters, press interviews, licensing, and management correspondence.",
    tag: "Studio & Media Track",
    examples: {
      name: [
        "e.g., Universal Music Publishing Group",
        "e.g., The Daily Star Entertainment Desk",
        "e.g., Filmfare Eastern Bureau",
        "e.g., Independent Composer & Lyricist Desk",
      ],
      email: [
        "e.g., aandr@universalmusic.com",
        "e.g., press@dailystar.net",
        "e.g., music@filmfare.com",
      ],
      brief: [
        "e.g., Song collaboration inquiry: Acoustic ballad composition with shared publishing rights...",
        "e.g., In-depth editorial interview exploring 8 years of vocal honors and studio craft...",
        "e.g., Synchronization license request for catalog release on upcoming OTT web series...",
      ],
    },
    chips: [
      {
        label: "+ Featured Vocal / Duet",
        template:
          "Proposal: Vocal Collaboration / Original Composition\nMood / Genre: Melodic Acoustic / Fusion\nDemo Link: [Audio Link]",
      },
      {
        label: "+ Press / Media Feature",
        template:
          "Outlet / Channel: [Publication or Network]\nTopic: Mahtim Inc. Ltd. / Recent Honors\nPublish Timeline: [Target Date]",
      },
      {
        label: "+ Catalog Sync Licensing",
        template:
          "License Scope: Track / Master Sync Inquiry\nMedium: Cinema / OTT / Documentary\nTerritory & Term: Worldwide, 5 Years",
      },
    ],
  },
};

/** High-end After-Effects animated typewriter effect for form placeholders */
function useTypewriter(phrases: string[], active: boolean) {
  const [displayText, setDisplayText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!active || phrases.length === 0) return;
    const current = phrases[phraseIdx % phrases.length];

    if (!isDeleting) {
      if (charIdx < current.length) {
        const timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIdx + 1));
          setCharIdx((c) => c + 1);
        }, 38);
        return () => clearTimeout(timeout);
      } else {
        const pause = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
        return () => clearTimeout(pause);
      }
    } else {
      if (charIdx > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(current.slice(0, charIdx - 1));
          setCharIdx((c) => c - 1);
        }, 18);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false);
        setPhraseIdx((p) => (p + 1) % phrases.length);
      }
    }
  }, [active, phrases, phraseIdx, charIdx, isDeleting]);

  return displayText;
}

export function GuidedContactForm({
  idPrefix,
  layoutId,
  track: controlledTrack,
  onTrackChange,
  resetSignal = 0,
  className = "",
}: GuidedContactFormProps) {
  const [internalTrack, setInternalTrack] = useState<InquiryTrack>("b2b");
  const activeTrackKey = controlledTrack ?? internalTrack;
  const activeTrack = TRACK_CONFIG[activeTrackKey];

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<"name" | "email" | "brief" | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const briefRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (resetSignal > 0) {
      setSubmitted(false);
    }
  }, [resetSignal]);

  const handleTrackSelect = (next: InquiryTrack) => {
    setInternalTrack(next);
    onTrackChange?.(next);
    setSubmitted(false);
  };

  const hasName = senderName.trim().length >= 2;
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim());
  const hasBrief = brief.trim().length >= 8;
  const completedCount = Number(hasName) + Number(hasEmail) + Number(hasBrief);
  const progressRatio = Math.max(0.08, completedCount / 3);
  const allReady = completedCount === 3;

  // Next step needing action
  const currentActiveStep: "name" | "email" | "brief" = !hasName
    ? "name"
    : !hasEmail
    ? "email"
    : "brief";

  // Typewriter placeholders that actively demonstrate how to fill each field
  const namePlaceholder = useTypewriter(activeTrack.examples.name, !senderName && focusedField !== "name");
  const emailPlaceholder = useTypewriter(activeTrack.examples.email, !senderEmail && focusedField !== "email");
  const briefPlaceholder = useTypewriter(activeTrack.examples.brief, !brief && focusedField !== "brief");

  const jumpToTarget = (target: "name" | "email" | "brief") => {
    if (target === "name") nameRef.current?.focus();
    else if (target === "email") emailRef.current?.focus();
    else if (target === "brief") briefRef.current?.focus();
  };

  const applyTemplate = (template: string) => {
    setBrief(template);
    briefRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim()) {
      jumpToTarget(!hasName ? "name" : "email");
      return;
    }
    setSubmitted(true);
  };

  const steps = [
    {
      id: "name" as const,
      num: "01",
      label: "Client Identity",
      guidance: "Enter commissioning artist, brand, or studio",
      done: hasName,
    },
    {
      id: "email" as const,
      num: "02",
      label: "Official Email",
      guidance: "Provide address for direct contract & rider dispatch",
      done: hasEmail,
    },
    {
      id: "brief" as const,
      num: "03",
      label: "Production Brief",
      guidance: "State target dates, format & deliverables",
      done: hasBrief,
    },
  ];

  const activeGuidance = steps.find(
    (s) => s.id === (focusedField ?? currentActiveStep)
  );

  return (
    <div className={`space-y-5 ${className}`}>
      {/* PayPal Segmented Track Switcher */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f6f7f9] border border-[#dfe4ea]">
        {(["b2b", "performing", "collab"] as const).map((key) => {
          const isActive = activeTrackKey === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleTrackSelect(key)}
              className={`relative py-2 px-2.5 sm:px-3 rounded-full text-[12px] sm:text-[13px] font-medium transition-colors ${
                isActive ? "text-white" : "text-[#52525B] hover:text-[#090A0F]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={{ type: "spring", stiffness: 340, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#D91B1B]"
                />
              )}
              <span className="relative z-10">{TRACK_CONFIG[key].label}</span>
            </button>
          );
        })}
      </div>

      {/* Track Title */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTrackKey}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.22, ease: MAHTIM_EASE }}
          className="text-[13px] text-[#52525B]"
        >
          <strong className="font-semibold text-[#090A0F]">{activeTrack.title}:</strong>{" "}
          {activeTrack.hint}
        </motion.div>
      </AnimatePresence>

      {/* AFTER-EFFECTS GUIDED PROGRESSION BAR: Shows customer current step & directions */}
      {!submitted && (
        <div className="rounded-[14px] bg-[#FAF8F6] border border-[#E6E2DC] p-3.5 sm:p-4 space-y-3 relative overflow-hidden">
          {/* Top Step Row with Dynamic After-Effects Indicator */}
          <div className="flex items-center justify-between gap-3">
            <div className="grid grid-cols-3 gap-2 flex-1">
              {steps.map((s, sIdx) => {
                const isCurrent = (focusedField ?? currentActiveStep) === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToTarget(s.id)}
                    className={`relative text-left py-1.5 px-2.5 rounded-[8px] transition-all flex flex-col justify-center ${
                      isCurrent
                        ? "bg-white shadow-[0_2px_10px_rgba(9,10,15,0.06)] border border-[#E6E2DC]"
                        : "hover:bg-white/60"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`ac-mono text-[10.5px] font-semibold ${
                          s.done
                            ? "text-[#D91B1B]"
                            : isCurrent
                            ? "text-[#090A0F]"
                            : "text-[#9CA3AF]"
                        }`}
                      >
                        {s.num}
                      </span>
                      <span
                        className={`text-[12px] font-medium truncate ${
                          s.done
                            ? "text-[#090A0F]"
                            : isCurrent
                            ? "text-[#090A0F]"
                            : "text-[#6B7280]"
                        }`}
                      >
                        {s.label}
                      </span>
                      {s.done && (
                        <Check weight="bold" className="w-3 h-3 text-[#D91B1B] ml-auto shrink-0" />
                      )}
                    </div>
                    {/* Active Step Indicator Line */}
                    {isCurrent && (
                      <motion.div
                        layoutId="active-step-line"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#D91B1B] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="ac-mono text-[11.5px] font-medium text-right shrink-0">
              {allReady ? (
                <span className="text-[#D91B1B] font-semibold">Ready to Send</span>
              ) : (
                <span className="text-[#6B7280]">{completedCount}/3 Completed</span>
              )}
            </div>
          </div>

          {/* Continuous Micro-Motion Hairline Progress Bar */}
          <div className="h-[2px] w-full rounded-full bg-[#E6E2DC] overflow-hidden">
            <motion.div
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.45, ease: MAHTIM_EASE }}
              style={{ transformOrigin: "0% 50%" }}
              className="h-full w-full bg-[#D91B1B]"
            />
          </div>

          {/* After Effects Live Step Directive (Shows user exactly what to do next) */}
          <div className="flex items-center gap-2 pt-0.5 min-h-[22px]">
            <motion.div
              animate={{ y: [0, 2, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-4 h-4 rounded-full bg-[#FCEBEB] text-[#D91B1B] flex items-center justify-center shrink-0"
            >
              <ArrowDown weight="bold" className="w-2.5 h-2.5" />
            </motion.div>

            <AnimatePresence mode="wait">
              {activeGuidance && (
                <motion.div
                  key={activeGuidance.id}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.25, ease: MAHTIM_EASE }}
                  className="text-[12px] text-[#484a61] flex items-center gap-1.5 flex-wrap"
                >
                  <span className="font-semibold text-[#090A0F]">
                    Step {activeGuidance.num}:
                  </span>
                  <span>{activeGuidance.guidance}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.35, ease: MAHTIM_EASE }}
          className="p-5 sm:p-6 rounded-[12px] bg-[#FCEBEB] text-[#090A0F] space-y-3 border border-[#D91B1B]/20"
        >
          <div className="flex items-center gap-2 font-semibold text-[16px]">
            <ShieldCheck weight="fill" className="w-5 h-5 text-[#D91B1B]" />
            <span>Brief prepared for Mahtim Inc. Ltd.</span>
          </div>
          <p className="text-[14px] text-[#52525B]">
            Thank you, <strong>{senderName}</strong>. Your inquiry is formatted and ready to dispatch to{" "}
            <span className="ac-mono text-[#090A0F]">contact@mahtiminc.com</span>.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:contact@mahtiminc.com?subject=${encodeURIComponent(
                `[${activeTrack.tag}] Inquiry from ${senderName}`
              )}&body=${encodeURIComponent(
                `Name: ${senderName}\nEmail: ${senderEmail}\nTrack: ${activeTrack.title}\n\nBrief:\n${brief}`
              )}`}
              className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
            >
              <span>Open Email Draft</span>
              <ArrowRight weight="bold" className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSenderName("");
                setSenderEmail("");
                setBrief("");
              }}
              className="h-[44px] px-6 rounded-full bg-white border border-[#dfe4ea] text-[14px] font-medium text-[#090A0F] hover:border-[#D91B1B] transition-colors"
            >
              Send another
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Step 1: Name with AE Typewriter Demonstration */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`${idPrefix}-name`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#090A0F]"
                >
                  <span
                    className={`ac-mono text-[10px] px-1.5 py-0.5 rounded transition-colors ${
                      focusedField === "name" || hasName
                        ? "bg-[#D91B1B] text-white"
                        : "bg-[#f6f7f9] text-[#52525B]"
                    }`}
                  >
                    1
                  </span>
                  <span>Name or organization</span>
                </label>
                {hasName && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-[11px] font-medium text-[#D91B1B] inline-flex items-center gap-0.5"
                  >
                    <Check weight="bold" className="w-3 h-3" /> OK
                  </motion.span>
                )}
              </div>
              <div className="relative rounded-[8px] overflow-hidden">
                <input
                  ref={nameRef}
                  id={`${idPrefix}-name`}
                  type="text"
                  required
                  value={senderName}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField((f) => (f === "name" ? null : f))}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={namePlaceholder || "Studio, brand, or organizer"}
                  className={`w-full h-[44px] px-4 rounded-[8px] bg-[#f6f7f9] border text-[14px] text-[#090A0F] placeholder:text-[#9CA3AF] focus:outline-none transition-colors ${
                    focusedField === "name"
                      ? "border-[#D91B1B] bg-white shadow-[0_0_0_1px_#D91B1B]"
                      : currentActiveStep === "name"
                      ? "border-[#D91B1B]/40"
                      : "border-[#dfe4ea]"
                  }`}
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: focusedField === "name" ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: MAHTIM_EASE }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D91B1B] pointer-events-none"
                />
              </div>
            </div>

            {/* Step 2: Email with AE Typewriter Demonstration */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={`${idPrefix}-email`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#090A0F]"
                >
                  <span
                    className={`ac-mono text-[10px] px-1.5 py-0.5 rounded transition-colors ${
                      focusedField === "email" || hasEmail
                        ? "bg-[#D91B1B] text-white"
                        : "bg-[#f6f7f9] text-[#52525B]"
                    }`}
                  >
                    2
                  </span>
                  <span>Return email</span>
                </label>
                {hasEmail && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-[11px] font-medium text-[#D91B1B] inline-flex items-center gap-0.5"
                  >
                    <Check weight="bold" className="w-3 h-3" /> Valid
                  </motion.span>
                )}
              </div>
              <div className="relative rounded-[8px] overflow-hidden">
                <input
                  ref={emailRef}
                  id={`${idPrefix}-email`}
                  type="email"
                  required
                  value={senderEmail}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField((f) => (f === "email" ? null : f))}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder={emailPlaceholder || "you@company.com"}
                  className={`w-full h-[44px] px-4 rounded-[8px] bg-[#f6f7f9] border text-[14px] text-[#090A0F] placeholder:text-[#9CA3AF] focus:outline-none transition-colors ${
                    focusedField === "email"
                      ? "border-[#D91B1B] bg-white shadow-[0_0_0_1px_#D91B1B]"
                      : currentActiveStep === "email"
                      ? "border-[#D91B1B]/40"
                      : "border-[#dfe4ea]"
                  }`}
                />
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: focusedField === "email" ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: MAHTIM_EASE }}
                  style={{ transformOrigin: "0% 50%" }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D91B1B] pointer-events-none"
                />
              </div>
            </div>
          </div>

          {/* Step 3: Brief with AE Typewriter Demonstration + 1-Click Starter Chips */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor={`${idPrefix}-brief`}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#090A0F]"
              >
                <span
                  className={`ac-mono text-[10px] px-1.5 py-0.5 rounded transition-colors ${
                    focusedField === "brief" || hasBrief
                      ? "bg-[#D91B1B] text-white"
                      : "bg-[#f6f7f9] text-[#52525B]"
                  }`}
                >
                  3
                </span>
                <span>Scope, timeline &amp; deliverables</span>
              </label>
              <span className="text-[11.5px] text-[#6B7280]">Tap a 1-click starter chip</span>
            </div>

            <div className="relative rounded-[8px] overflow-hidden">
              <textarea
                ref={briefRef}
                id={`${idPrefix}-brief`}
                rows={3}
                value={brief}
                onFocus={() => setFocusedField("brief")}
                onBlur={() => setFocusedField((f) => (f === "brief" ? null : f))}
                onChange={(e) => setBrief(e.target.value)}
                placeholder={briefPlaceholder || "Describe your event date, vocal/AV format, or tap a chip below"}
                className={`w-full p-4 rounded-[8px] bg-[#f6f7f9] border text-[14px] text-[#090A0F] placeholder:text-[#9CA3AF] focus:outline-none transition-colors ${
                  focusedField === "brief"
                    ? "border-[#D91B1B] bg-white shadow-[0_0_0_1px_#D91B1B]"
                    : currentActiveStep === "brief"
                    ? "border-[#D91B1B]/40"
                    : "border-[#dfe4ea]"
                }`}
              />
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ scaleX: focusedField === "brief" ? 1 : 0 }}
                transition={{ duration: 0.35, ease: MAHTIM_EASE }}
                style={{ transformOrigin: "0% 50%" }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D91B1B] pointer-events-none"
              />
            </div>

            {/* Interactive 1-Click Starter Chips with rapid fill animation */}
            <div className="flex flex-wrap gap-1.5">
              {activeTrack.chips.map((chip) => (
                <motion.button
                  key={chip.label}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => applyTemplate(chip.template)}
                  className="px-2.5 py-1 rounded-full bg-[#FAF8F6] hover:bg-[#FCEBEB] border border-[#E6E2DC] hover:border-[#D91B1B]/40 text-[11.5px] font-medium text-[#484a61] hover:text-[#D91B1B] transition-colors"
                >
                  {chip.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Submit Button with AE Ambient Sheen Sweep */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.008 }}
            whileTap={{ scale: 0.985 }}
            className={`group relative overflow-hidden w-full h-[46px] rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white font-medium text-[14px] transition-all flex items-center justify-center gap-2 ${
              allReady ? "shadow-[0_10px_28px_rgba(217,27,27,0.35)]" : "shadow-sm"
            }`}
          >
            <motion.span
              aria-hidden="true"
              animate={{ x: ["-130%", "230%"] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                repeatDelay: allReady ? 1.2 : 2.5,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
            />
            <span className="relative z-10">
              {allReady ? "Create Magic — Dispatch Ready" : "Create Magic"}
            </span>
            <ArrowRight
              weight="bold"
              className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>
        </form>
      )}
    </div>
  );
}
