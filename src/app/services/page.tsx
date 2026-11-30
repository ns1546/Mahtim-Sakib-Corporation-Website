import type { Metadata } from "next";
import { ServicesPageView } from "@/components/mahtim/pages/services-view";

export const metadata: Metadata = {
  title: "Services & Capabilities | Mahtim Inc. Ltd.",
  description:
    "Performing arts, digital contents, audio and visual production, distribution, and promotion for B2C listeners and B2B brands.",
};

export default function ServicesPage() {
  return <ServicesPageView />;
}
