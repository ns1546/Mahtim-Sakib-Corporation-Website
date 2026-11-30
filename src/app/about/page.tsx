import type { Metadata } from "next";
import { AboutPageView } from "@/components/mahtim/pages/about-view";

export const metadata: Metadata = {
  title: "About Mahtim Inc. Ltd. | Magic, in the Making",
  description:
    "Eight years and counting—written in late nights, raw melodies, and quiet obsession before incorporation in 2026.",
};

export default function AboutPage() {
  return <AboutPageView />;
}
