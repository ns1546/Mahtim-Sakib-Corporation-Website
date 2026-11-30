import type { Metadata } from "next";
import { PortfolioPageView } from "@/components/mahtim/pages/portfolio-view";

export const metadata: Metadata = {
  title: "Portfolio & Official Channels | Mahtim Inc. Ltd.",
  description:
    "Explore @MahtimOfficial, @MahtimOntheMic, Spotify discography, and B2B audio-visual commissions.",
};

export default function PortfolioPage() {
  return <PortfolioPageView />;
}
