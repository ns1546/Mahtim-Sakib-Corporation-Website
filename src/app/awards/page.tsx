import type { Metadata } from "next";
import { AwardsPageView } from "@/components/mahtim/pages/awards-view";

export const metadata: Metadata = {
  title: "Awards, Recognition & News | Mahtim Inc. Ltd.",
  description:
    "Four Best Singer titles, two Filmfare Playback nominations, international honors, and official dispatches from Mahtim Inc. Ltd.",
};

export default function AwardsPage() {
  return <AwardsPageView />;
}
