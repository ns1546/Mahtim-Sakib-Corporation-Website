"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { MahtimHeader } from "./header";
import { MahtimHero } from "./hero";
import { MahtimMetricsBanner } from "./metrics-banner";
import { MahtimServicesGrid, MahtimStickyVideoStage } from "./services-grid";
import { MahtimPortfolioShowcase } from "./portfolio-showcase";
import { MahtimMotionShowcase } from "./motion-showcase";
import { MahtimAboutStory } from "./about-story";
import { MahtimAwardsHall } from "./awards-hall";
import { MahtimTeamSection } from "./team-section";
import { MahtimContactSection } from "./contact-section";
import { MahtimFooter } from "./footer";

export function MahtimFlagshipPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#090A0F] antialiased selection:bg-[#D91B1B] selection:text-white">
        <MahtimHeader />

        <main>
          {/* Upper White Surface (scrolls upward to reveal the pinned video below) */}
          <div className="relative z-20 bg-white shadow-[0_24px_60px_rgba(9,10,15,0.22)]">
            <MahtimHero />
            <MahtimMetricsBanner />
            <MahtimServicesGrid />
          </div>

          {/* Lower-Layer Stationary Video Stage + Full Remaining White Website Gliding Over Its Upper Side */}
          <div className="relative -mt-[100dvh]">
            <MahtimStickyVideoStage />

            {/* Clean scroll reveal dwell window so users view the stationary video before the lower website rises over it */}
            <div className="h-[88vh] pointer-events-none" aria-hidden="true" />

            {/* Full Lower Website Curtain Riding Directly Over the Sticky Video */}
            <div className="relative z-20 bg-white rounded-t-[24px] shadow-[0_-24px_70px_rgba(9,10,15,0.28)]">
              <MahtimPortfolioShowcase />
              <MahtimMotionShowcase />
              <MahtimAboutStory />
              <MahtimAwardsHall />
              <MahtimTeamSection />
              <MahtimContactSection />
              <MahtimFooter />
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
