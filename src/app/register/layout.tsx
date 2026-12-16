import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register for a Women-Only Trip | Fernway",
  description:
    "Register for upcoming Fernway women-only tours from Bhopal: Pachmarhi (MPT Amaltas), Gandhi Sagar, Goa, Vietnam, Chanderi, Ujjain & Maheshwar.",
  alternates: {
    canonical: "https://www.fernway.in/register",
  },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
