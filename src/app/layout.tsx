import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Caveat } from "next/font/google";
import Script from "next/script";
import SiteStructuredData from "@/components/StructuredData";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fernway.in"),
  verification: { google: "BL7QDPO-mmVoconJDJIrIW_jUXsjvHHHe5NR7RftAKk" },
  title: "Fernway | Women-Only Group Trips from Bhopal, India",
  description:
    "Small, founder-led trips for women from Bhopal: Madhya Pradesh, Goa and Vietnam. 8–20 women per group. Travel freely, travel safely. Solo, not alone.",
  keywords: [
    "women only trips",
    "women only group tours from Bhopal",
    "safe group tours for women in India",
    "Madhya Pradesh women tours",
    "Pachmarhi women only trip",
    "Gandhi Sagar women trip",
    "female solo travel community India",
    "Fernway travel",
    "Pallavi Vyas Fernway",
  ],
  authors: [{ name: "Pallavi Vyas", url: "https://www.fernway.in" }],
  alternates: {
    canonical: "https://www.fernway.in",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Fernway | Women-Only Group Trips from Bhopal, India",
    description:
      "Small, founder-led trips for women from Bhopal: Madhya Pradesh, Goa and Vietnam. 8–20 women per group. Travel freely, travel safely. Solo, not alone.",
    url: "https://www.fernway.in",
    type: "website",
    locale: "en_IN",
    siteName: "Fernway — Women Who Wander",
    images: [
      {
        url: "/brand/fernway_logo_full_color.png",
        width: 1200,
        height: 630,
        alt: "Fernway Women-Only Travel Collective",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${montserrat.variable} ${caveat.variable} font-sans bg-ivory-100 text-fern-950 antialiased selection:bg-gold-500 selection:text-white`}
      >
        <SiteStructuredData />
        {children}
        {/* Google Analytics 4 (fernwayindia@gmail.com, property "fernway.in") */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-DKPY327BDY" strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-DKPY327BDY');`}
        </Script>
      </body>
    </html>
  );
}
