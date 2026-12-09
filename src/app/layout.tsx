import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gatewaywebs.com"),
  title: {
    default: "Gateway Webs | Website Design, SEO & Digital Marketing Company India",
    template: "%s | Gateway Webs",
  },
  description:
    "Gateway Webs is a trusted IT solutions company in India offering custom website design, web development, e-commerce platforms, mobile apps, SEO, and digital marketing.",
  keywords: [
    "Gateway Webs",
    "Website Design India",
    "Website Development Visakhapatnam",
    "SEO Services India",
    "E-Commerce Website Development",
    "Digital Marketing Agency Andhra Pradesh",
    "Mobile App Development Hyderabad",
  ],
  icons: {
    icon: "/images/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Gateway Webs",
    title: "Gateway Webs | Website Design, SEO & Digital Marketing Company India",
    description:
      "Building high-performing websites, e-commerce platforms, mobile applications, and SEO strategies for businesses across India.",
    url: "https://gatewaywebs.com",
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#0D0F12] selection:bg-[#D4FA4B] selection:text-[#0D0F12]">
        {children}
      </body>
    </html>
  );
}
