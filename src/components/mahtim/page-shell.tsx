"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { MahtimHeader } from "./header";
import { MahtimFooter } from "./footer";

interface PageShellProps {
  children: React.ReactNode;
}

export function MahtimPageShell({ children }: PageShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#090A0F] flex flex-col selection:bg-[#D91B1B] selection:text-white">
        <MahtimHeader />
        <main className="flex-1">{children}</main>
        <MahtimFooter />
      </div>
    </MotionConfig>
  );
}
