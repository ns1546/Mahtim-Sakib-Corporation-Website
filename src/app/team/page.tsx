import type { Metadata } from "next";
import { TeamPageView } from "@/components/mahtim/pages/team-view";

export const metadata: Metadata = {
  title: "Leadership & Team Directory | Mahtim Inc. Ltd.",
  description:
    "Full operational leadership of Mahtim Inc. Ltd.: Founder & CEO Mahtim Shakib Rahman, Creative Director Sheikh Sarwar Hussaini Shoikot, Admin Mehedi Hasan Munshi, and Chauffeur Mohammad Firoz.",
};

export default function TeamPage() {
  return <TeamPageView />;
}
