import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Pallavi & Fernway Concierge | Bhopal, India",
  description:
    "Reach out to Pallavi Vyas and the Fernway concierge in Bhopal for women-only trip itineraries, room sharing, and custom group departures.",
  alternates: {
    canonical: "https://www.fernway.in/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
