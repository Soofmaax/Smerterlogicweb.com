import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import { DocumentLanguage } from "@/components/site/document-language";
import { siteLanguage } from "@/lib/site-language";
import { Header } from "@/components/site/header";
import { AudienceMeasurement } from "@/components/site/audience-measurement";
import { Footer } from "@/components/site/footer";
import { UXEnhancer } from "@/components/site/ux-enhancer";
import { ScrollProgress } from "@/components/site/scroll-progress";

import { GyroTilt } from "@/components/site/gyro-tilt";
import {
  SITE_URL,
  BRAND_DOMAIN,
  COMPANY_NAME,
  CONTACT_EMAIL,
  PHONE_NUMBER_PUBLIC,
} from "@/config/site";

import { headers } from "next/headers";

const anonymousPro = localFont({
  src: [
    { path: "./fonts/anonymous-pro-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/anonymous-pro-latin-700-normal.woff2", weight: "700" }
  ],
  display: "swap",
  variable: "--font-anonymous-pro",
});
const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/dm-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/dm-sans-latin-700-normal.woff2", weight: "700" }
  ],
  display: "swap",
  variable: "--font-dm-sans",
});

const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sites vitrines statiques pour TPE & professions libérales — smarterlogicweb.com",
    template: "%s — smarterlogicweb.com",
  },
  description:
    "Sites vitrines statiques ultra-rapides pour TPE, PME et professions libérales. Core Web Vitals optimisés, zéro maintenance technique obligatoire, SEO et sécurité intégrés.",
  keywords: [
    "site vitrine statique",
    "sites vitrines TPE",
    "professions libérales",
    "création site web",
    "refonte site vitrine",
    "Next.js",
    "Tailwind CSS",
    "SEO",
    "performance web",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon", sizes: "32x32", type: "image/png" },
      { url: "/logo-noir.png", type: "image/png" },
    ],
    apple: "/apple-icon",
    shortcut: ["/icon"],
  },
  manifest: "/manifest.webmanifest?v=5",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: BRAND_DOMAIN,
    url: SITE_URL,
    title: "Sites vitrines statiques pour TPE & professions libérales — smarterlogicweb.com",
    description:
      "Sites vitrines statiques ultra-rapides pour TPE, PME et professions libérales. Core Web Vitals optimisés, zéro maintenance technique obligatoire, SEO et sécurité intégrés.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sites vitrines statiques pour TPE & professions libérales — smarterlogicweb.com",
    description:
      "Sites vitrines statiques ultra-rapides pour TPE, PME et professions libérales. Core Web Vitals optimisés, zéro maintenance technique obligatoire, SEO et sécurité intégrés.",
    images: ["/opengraph-image"],
  },
  verification: {
    google: "icboO_CSLrw9wrG8c_4iRbw6jy6W1WItmeJOM-e3npg",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const publicPage = (await headers()).get("x-slw-public-page") === "1";
  return {
    ...siteMetadata,
    robots: publicPage ? null : { index: false, follow: false },
  };
}

const jsonLdOrg = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  url: SITE_URL,
  sameAs: [
    "https://www.linkedin.com/in/salwaessafi/",
    "https://github.com/Soofmaax",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: CONTACT_EMAIL,
      contactType: "customer support",
      availableLanguage: ["fr", "en"],
      areaServed: "FR",
    },
  ],
};

const jsonLdSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  url: SITE_URL,
  name: BRAND_DOMAIN,
};

const phonePublic = PHONE_NUMBER_PUBLIC;
const phoneDigits = phonePublic ? phonePublic.replace(/[^+\d]/g, "") : "";
const ADDRESS_STREET = process.env.NEXT_PUBLIC_COMPANY_STREET || "";
const ADDRESS_POSTAL_CODE = process.env.NEXT_PUBLIC_COMPANY_ZIP || "";
const ADDRESS_LOCALITY = process.env.NEXT_PUBLIC_COMPANY_CITY || "";
const ADDRESS_REGION = process.env.NEXT_PUBLIC_COMPANY_REGION || "";
const OPENING_HOURS = process.env.NEXT_PUBLIC_OPENING_HOURS || "";

const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY_NAME,
  url: SITE_URL,
  areaServed: "France",
  address: {
    "@type": "PostalAddress",
    addressCountry: "FR",
    ...(ADDRESS_STREET ? { streetAddress: ADDRESS_STREET } : {}),
    ...(ADDRESS_LOCALITY ? { addressLocality: ADDRESS_LOCALITY } : {}),
    ...(ADDRESS_REGION ? { addressRegion: ADDRESS_REGION } : {}),
    ...(ADDRESS_POSTAL_CODE ? { postalCode: ADDRESS_POSTAL_CODE } : {}),
  },
  ...(phoneDigits ? { telephone: phoneDigits } : {}),
  ...(CONTACT_EMAIL ? { email: CONTACT_EMAIL } : {}),
  ...(OPENING_HOURS ? { openingHours: OPENING_HOURS } : {}),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f13" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headersList = await headers();
  let pathname =
    headersList.get("x-pathname") ||
    headersList.get("x-nextjs-matched-path") ||
    headersList.get("x-matched-path") ||
    headersList.get("x-invoke-path") ||
    headersList.get("x-original-url") ||
    "";
  if (pathname.includes("://")) {
    try {
      pathname = new URL(pathname).pathname;
    } catch {
      // ignore invalid URL values
    }
  }
  const htmlLang = siteLanguage(pathname);

  return (
    <html lang={htmlLang}>
      <head>
        <meta name="contact:phone_number" content="+33744407973" />
        <link rel="me" href="mailto:sonia@smarterlogicweb.com" />
      </head>
      <body className={`${anonymousPro.variable} ${dmSans.variable} bg-background text-foreground antialiased font-sans`}>
        <UXEnhancer />
        <ScrollProgress />
        
        <GyroTilt />

        <a href="#content" className="sr-only focus:not-sr-only fixed top-2 left-2 z-50 rounded bg-primary px-3 py-2 text-white">
          Passer au contenu
        </a>
        <div className="flex min-h-screen flex-col">
          <DocumentLanguage />
          <Header />
          <main id="content" className="flex-1 snap-y">{children}</main>
          <Footer />
        </div>

        {/* Right-hand friendly floating actions removed on request (mobile clutter) */}

        {/* Easter Eggs (fun, non-intrusive) */}
        <AudienceMeasurement />
      </body>
    </html>
  );
}