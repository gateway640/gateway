import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { GLOBAL_CORE_KEYWORDS } from "@/lib/seo";
import { buildGlobalGraphSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";

const outfit = localFont({
  src: "./fonts/outfit.woff2",
  variable: "--font-outfit",
  weight: "300 800",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-plus-jakarta",
  weight: "400 800",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAFC",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "Gateway Webs | Website Development, Mobile Apps, Software & Global SEO Agency",
    template: "%s | Gateway Webs",
  },
  description:
    "Gateway Webs is a full-stack website development, mobile app development (Android & iOS), custom software, e-commerce, and technical SEO agency serving Visakhapatnam (Vizag), Srikakulam, Hyderabad, India, and worldwide.",
  keywords: GLOBAL_CORE_KEYWORDS,
  applicationName: SITE_CONFIG.brandName,
  authors: [{ name: SITE_CONFIG.legalName, url: SITE_CONFIG.domain }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  icons: {
    icon: [{ url: "/images/brand/favicon.png", type: "image/png" }],
    apple: [{ url: "/images/brand/favicon.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.brandName,
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    title:
      "Gateway Webs | Website Development, Mobile Apps, Software & Global SEO Agency",
    description:
      "High-performing websites, Android & iOS mobile apps, custom CRM/ERP software, e-commerce platforms, and #1 technical SEO built for global and local business growth.",
    url: SITE_CONFIG.domain,
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Gateway Webs | Website Development, Mobile Apps, Software & Global SEO Agency",
    description:
      "Full-stack web engineering, Android & iOS apps, custom software, and measurable SEO across India and worldwide.",
    creator: "@Gatewaywebs2016",
  },
  other: {
    "ahrefs-site-verification": SITE_CONFIG.ahrefsVerification,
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
      className={`${outfit.variable} ${inter.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFC] text-[#0A0D14] selection:bg-[#00D3F3]/25 selection:text-[#0A0D14] font-sans">
        <JsonLd data={buildGlobalGraphSchema()} />
        {children}
      </body>
    </html>
  );
}
