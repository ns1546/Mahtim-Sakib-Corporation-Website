import type { Metadata } from "next";
import { ContactPageView } from "@/components/mahtim/pages/contact-view";

export const metadata: Metadata = {
  title: "Contact, Bookings & FAQs | Mahtim Inc. Ltd.",
  description:
    "Commission audio-visual productions, book live performing arts engagements, or connect with Mahtim Inc. Ltd. at contact@mahtiminc.com.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
