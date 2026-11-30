"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MahtimLogoMark } from "./svgs";

export function MahtimFooter() {
  const pathname = usePathname();

  return (
    <footer className="bg-white text-[#52525B] py-16 px-6 sm:px-7 border-t border-[#dfe4ea]">
      <div className="max-w-[1384px] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  if (window.location.hash) {
                    window.history.replaceState(null, "", "/");
                  }
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-2.5 w-fit"
            >
              <MahtimLogoMark className="w-8 h-8" />
              <span className="ac-display text-[16px] font-medium text-[#090A0F]">
                Mahtim Inc. Ltd.
              </span>
            </Link>
            <p className="text-[14px] text-[#52525B] leading-[1.6] max-w-sm">
              Magic, in the Making. Performing arts, Digital Contents, Audio and Visual Content Production, Distribution and Promotion.
            </p>
            <a
              href="mailto:contact@mahtiminc.com"
              className="inline-block text-[14px] font-medium text-[#090A0F] hover:text-[#D91B1B] transition-colors"
            >
              contact@mahtiminc.com
            </a>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-[14px]">
            <div className="font-semibold text-[#090A0F] mb-3">Services</div>
            <Link href="/services#performing-arts" className="block hover:text-[#090A0F] transition-colors">Performing Arts</Link>
            <Link href="/services#digital-contents" className="block hover:text-[#090A0F] transition-colors">Digital Contents</Link>
            <Link href="/services#av-production" className="block hover:text-[#090A0F] transition-colors">A/V Production</Link>
            <Link href="/services#distribution-promo" className="block hover:text-[#090A0F] transition-colors">Distribution</Link>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-[14px]">
            <div className="font-semibold text-[#090A0F] mb-3">Company</div>
            <Link href="/about" className="block hover:text-[#090A0F] transition-colors">About Us</Link>
            <Link href="/portfolio" className="block hover:text-[#090A0F] transition-colors">Portfolio</Link>
            <Link href="/awards" className="block hover:text-[#090A0F] transition-colors">Achievements</Link>
            <Link href="/team" className="block hover:text-[#090A0F] transition-colors">Our Team</Link>
            <Link href="/awards#news" className="block hover:text-[#090A0F] transition-colors">News</Link>
            <Link href="/contact#faq" className="block hover:text-[#090A0F] transition-colors">FAQs</Link>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-[14px]">
            <div className="font-semibold text-[#090A0F] mb-3">Channels</div>
            <a
              href="https://www.youtube.com/@MahtimOfficial"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[#090A0F] transition-colors"
            >
              YouTube (@MahtimOfficial)
            </a>
            <a
              href="https://www.youtube.com/@MahtimOntheMic"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[#090A0F] transition-colors"
            >
              YouTube (@MahtimOntheMic)
            </a>
            <a
              href="https://open.spotify.com/artist/5pVyXSwPTAvtizTHTTTITq"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[#090A0F] transition-colors"
            >
              Spotify Artist Profile
            </a>
            <a
              href="https://www.facebook.com/mahtimshakib.official/"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[#090A0F] transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/mahtimofficial/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:text-[#090A0F] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-[#ededed] flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#6B7280]">
          <div>&copy; 2026 Mahtim Inc. Ltd. All Rights Reserved.</div>
          <div>Company Location Undisclosed &middot; Global B2C &amp; B2B Operations</div>
        </div>
      </div>
    </footer>
  );
}
