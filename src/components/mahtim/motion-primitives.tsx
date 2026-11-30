"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useInView,
  animate,
} from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export const MAHTIM_EASE = [0.22, 1, 0.36, 1] as const;

/** Fixed 2px Sindoor Red reading progress rule across the top edge */
export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#D91B1B] z-50 pointer-events-none"
    />
  );
}

/** Architectural masked word-by-word text reveal for headings */
interface KineticTextProps {
  text: string;
  accentText?: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  immediate?: boolean;
}

export function KineticHeadline({
  text,
  accentText,
  className = "",
  as = "h2",
  delay = 0,
  immediate = false,
}: KineticTextProps) {
  const words = text.split(" ");
  const accentWords = accentText ? accentText.split(" ") : [];
  const Tag = motion[as];

  const animationProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.25 },
      };

  return (
    <Tag
      {...animationProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.038,
            delayChildren: delay,
          },
        },
      }}
      className={`ac-display ${className}`}
    >
      {words.map((word, idx) => (
        <span key={`w-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "108%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: { duration: 0.55, ease: MAHTIM_EASE },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}

      {accentWords.length > 0 && (
        <>
          {" "}
          {accentWords.map((word, idx) => (
            <span
              key={`a-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 text-[#D91B1B]"
            >
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "108%", opacity: 0 },
                  visible: {
                    y: "0%",
                    opacity: 1,
                    transition: { duration: 0.55, ease: MAHTIM_EASE },
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </>
      )}
    </Tag>
  );
}

/** Calm directional block entrance */
interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: RevealBlockProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: MAHTIM_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: MAHTIM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Smooth tabular counter triggered when entering viewport */
interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({
  to,
  suffix = "",
  duration = 1.1,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: MAHTIM_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** After-Effects-style masked kinetic title reveal for image & video overlays */
interface KineticImageTitleProps {
  eyebrow?: string;
  headline: string;
  subtitle?: string;
  sizeClass?: string;
  immediate?: boolean;
}

export function KineticImageTitle({
  eyebrow,
  headline,
  subtitle,
  sizeClass = "text-[30px] sm:text-[48px] lg:text-[58px]",
  immediate = false,
}: KineticImageTitleProps) {
  const words = headline.split(" ");
  const triggerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: false, amount: 0.35 },
      };

  return (
    <motion.div
      {...triggerProps}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.055, delayChildren: 0.06 },
        },
      }}
      className="flex flex-col items-center text-center gap-3.5 sm:gap-4 px-6 max-w-[960px] mx-auto"
    >
      {eyebrow && (
        <motion.div
          variants={{
            hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0 },
            visible: {
              clipPath: "inset(0 0% 0 0)",
              opacity: 1,
              transition: { duration: 0.55, ease: MAHTIM_EASE },
            },
          }}
          className="text-[13px] sm:text-[15px] font-medium text-[#FCEBEB] tracking-wide"
        >
          {eyebrow}
        </motion.div>
      )}

      <p
        className={`ac-display ${sizeClass} font-medium leading-[1.08] text-white flex flex-wrap justify-center gap-x-[0.26em] gap-y-1 drop-shadow-[0_6px_28px_rgba(0,0,0,0.72)]`}
      >
        {words.map((word, idx) => (
          <span key={idx} className="inline-block overflow-hidden py-1">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "115%", opacity: 0, filter: "blur(8px)" },
                visible: {
                  y: "0%",
                  opacity: 1,
                  filter: "blur(0px)",
                  transition: { duration: 0.65, ease: MAHTIM_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </p>

      {/* After-Effects horizontal Sindoor vector hairline expansion */}
      <motion.span
        variants={{
          hidden: { scaleX: 0, opacity: 0 },
          visible: {
            scaleX: 1,
            opacity: 1,
            transition: { duration: 0.75, delay: 0.25, ease: MAHTIM_EASE },
          },
        }}
        className="w-28 sm:w-36 h-[2.5px] rounded-full bg-[#D91B1B] origin-center"
      />

      {subtitle && (
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: 0.55, delay: 0.3, ease: MAHTIM_EASE },
            },
          }}
          className="text-[15px] sm:text-[18px] text-white/85 max-w-[600px] leading-[1.5]"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

/** Live After-Effects Writing / Typewriter Text Motion with SVG calligraphic brush underline */
interface WritingImageTitleProps {
  eyebrow?: string;
  phrases: string[];
  sizeClass?: string;
}

export function WritingImageTitle({
  eyebrow,
  phrases,
  sizeClass = "text-[34px] sm:text-[52px] lg:text-[64px]",
}: WritingImageTitleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { amount: 0.35 });
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

  const currentPhrase = phrases[phraseIdx % phrases.length];

  useEffect(() => {
    if (!inView) return;
    if (charCount < currentPhrase.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 52);
      return () => clearTimeout(t);
    }
    const pause = setTimeout(() => {
      setCharCount(0);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }, 2200);
    return () => clearTimeout(pause);
  }, [inView, charCount, currentPhrase, phrases.length]);

  const drawRatio = currentPhrase.length > 0 ? charCount / currentPhrase.length : 1;

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center text-center gap-3.5 px-6 max-w-[960px] mx-auto"
    >
      {eyebrow && (
        <span className="text-[13px] sm:text-[15px] font-medium text-[#FCEBEB]">
          {eyebrow}
        </span>
      )}

      <div className="relative inline-flex items-center justify-center min-h-[1.25em]">
        <p
          className={`ac-display ${sizeClass} font-medium leading-[1.1] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]`}
        >
          {currentPhrase.slice(0, charCount)}
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.75, ease: "linear" }}
            className="inline-block w-[3px] h-[0.82em] bg-[#D91B1B] ml-1.5 align-middle rounded-full"
          />
        </p>
      </div>

      {/* Synchronized SVG Brush-Stroke Underline drawn in lockstep with writing text */}
      <svg
        viewBox="0 0 260 12"
        className="w-40 sm:w-56 h-3 overflow-visible"
        aria-hidden="true"
      >
        <motion.path
          d="M 4 7 Q 130 2, 256 7"
          fill="none"
          stroke="#D91B1B"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawRatio }}
          transition={{ duration: 0.12, ease: "linear" }}
        />
      </svg>
    </div>
  );
}

/** Shared Editorial Header Banner for Multi-Page Routes (/services, /portfolio, /about, /awards, /team, /contact) */
interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tone?: "light" | "stone" | "dark";
}

export function SubpageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  tone = "stone",
}: SubpageHeroProps) {
  const bgClass =
    tone === "dark"
      ? "bg-[#141312] text-white border-b border-white/10"
      : tone === "stone"
      ? "bg-[#FAF8F6] text-[#090A0F] border-b border-[#E6E2DC]"
      : "bg-white text-[#090A0F] border-b border-[#ededed]";

  const subColor = tone === "dark" ? "text-white/75" : "text-[#52525B]";
  const eyebrowColor = tone === "dark" ? "text-[#FCEBEB]" : "text-[#D91B1B]";

  return (
    <section className={`${bgClass} pt-14 pb-16 lg:pt-20 lg:pb-24 px-6 sm:px-7`}>
      <div className="max-w-[1384px] mx-auto">
        <div className="max-w-[820px] space-y-6">
          <RevealBlock immediate delay={0}>
            <div className="flex items-center gap-2 text-[13px] font-medium">
              <Link href="/" className={`${subColor} hover:text-[#D91B1B] transition-colors`}>
                Home
              </Link>
              <span className={subColor}>/</span>
              <span className={eyebrowColor}>{eyebrow}</span>
            </div>
          </RevealBlock>

          <KineticHeadline
            as="h1"
            immediate
            delay={0.05}
            text={title}
            accentText={titleAccent}
            className="text-[40px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.1]"
          />

          <RevealBlock immediate delay={0.14}>
            <p className={`text-[17px] sm:text-[18px] leading-[1.5] max-w-[640px] ${tone === "dark" ? "text-white/75" : "text-[#484a61]"}`}>
              {description}
            </p>
          </RevealBlock>

          {(primaryCta || secondaryCta) && (
            <RevealBlock immediate delay={0.2}>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex items-center gap-2 h-[44px] px-6 rounded-full bg-[#D91B1B] hover:bg-[#B21111] text-white text-[14px] font-medium transition-colors"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowRight weight="bold" className="w-4 h-4" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={`inline-flex items-center justify-center h-[44px] px-6 rounded-full border text-[14px] font-medium transition-colors ${
                      tone === "dark"
                        ? "border-white/20 text-white hover:bg-white/10"
                        : "border-[#dfe4ea] bg-white text-[#090A0F] hover:bg-[#f6f7f9]"
                    }`}
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            </RevealBlock>
          )}
        </div>
      </div>
    </section>
  );
}
