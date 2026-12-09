import type { Metadata } from "next";
import { IBM_Plex_Mono, Lexend, Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { SITE_CONFIG } from "@/data/mentorix-content";

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.heroHeadline} — ${SITE_CONFIG.location}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Mentorix Institute is a Dubai-based education partner offering University Admissions, Attestation & Equivalency, Language Training & Study Abroad, Professional & Corporate Courses, Logistics Training, and School Tuition (Grades 7–12).",
  keywords: [
    "Mentorix Institute",
    "Dubai education institute",
    "university admissions Dubai",
    "MOFA attestation UAE",
    "UAE MOE degree equivalency",
    "IELTS preparation Dubai",
    "study abroad consultants Dubai",
    "corporate training Dubai",
    "logistics supply chain training UAE",
    "school tuition Grades 7-12 Dubai",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "/",
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.heroHeadline}`,
    description: SITE_CONFIG.heroIntro,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Mentorix Institute — Where Potential Meets Purpose",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.heroHeadline}`,
    description: SITE_CONFIG.heroIntro,
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${sourceSans.variable} ${newsreader.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-brand-navy antialiased">
        <ScrollProgressBar />
        <OrganizationJsonLd />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
