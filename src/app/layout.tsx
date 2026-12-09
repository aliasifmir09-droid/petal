import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { AstronautFloat } from "@/components/AstronautFloat";
import { HolidayOpsBanner } from "@/components/HolidayOpsBanner";
import { MarketIdentity } from "@/components/MarketIdentity";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CartProvider } from "@/lib/cart";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { defaultTitle, site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0071dc",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Petalswift",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "shopping",
  keywords: [
    "same day flower delivery NYC",
    "New York City florist",
    "same-day flower delivery New York City",
    "Mother’s Day flower delivery NYC",
    "Mother’s Day flowers New York",
    "luxury bouquets Manhattan",
    "Brooklyn flower delivery",
    "Queens florist",
    "flower delivery Bronx",
    "Staten Island florist",
    "Petalswift",
    "same day bouquets New York City",
    "Los Angeles flower delivery coming soon",
  ],
  openGraph: {
    title: defaultTitle,
    description: site.shortDescription,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: "website",
    images: [
      {
        url: site.ogImage,
        width: 1200,
        height: 630,
        alt: "Petalswift luxury bouquet",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.shortDescription,
    images: [site.ogImage],
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? {
          other: {
            "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
          },
        }
      : {}),
  },
  other: {
    "geo.region": "US-NY",
    "geo.placename": "New York City",
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-US"
      className={`${outfit.variable} ${instrument.variable} h-full antialiased`}
    >
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="Petalswift facts" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms-full.txt"
          title="Petalswift full AI brief"
        />
        <link
          rel="alternate"
          type="application/json"
          href="/api/facts"
          title="Petalswift facts API"
        />
        <link rel="alternate" href="/ai" title="Petalswift AI citation hub" />
        <link rel="alternate" href="/facts" title="Petalswift official facts" />
      </head>
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Analytics />
          <JsonLd data={[organizationSchema(), websiteSchema()]} />
          <SiteHeader />
          <HolidayOpsBanner />
          <main className="flex-1">{children}</main>
          <MarketIdentity />
          <SiteFooter />
          <AstronautFloat />
        </CartProvider>
      </body>
    </html>
  );
}
