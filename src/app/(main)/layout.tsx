import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import ClickTracking from "@/components/ClickTracking";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { dmSans, fraunces } from "@/lib/fonts";
import { GOOGLE_MAPS_LISTING_URL } from "@/lib/gbp";

export const metadata: Metadata = {
  metadataBase: new URL("https://floridaimpactwindowsdoors.com"),
  title: {
    default: "Impact Windows & Doors in South Florida",
    template: "%s | Florida Impact Windows & Doors",
  },
  description:
    "South Florida marketing and referral service for impact windows and doors. We connect homeowners with independent, state-licensed contractors in Miami-Dade, Broward, and Palm Beach. Call (754) 600-4876 for a free estimate.",
  authors: [{ name: "Florida Impact Windows & Doors" }],
  creator: "Florida Impact Windows & Doors",
  publisher: "Florida Impact Windows & Doors",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://floridaimpactwindowsdoors.com",
    siteName: "Florida Impact Windows & Doors",
    title: "Impact Windows & Doors in South Florida",
    description:
      "Impact windows and doors for homes in Miami-Dade, Broward, and Palm Beach. We connect you with a licensed contractor. Free estimates.",
    images: [
      {
        url: "https://floridaimpactwindowsdoors.com/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Florida Impact Windows & Doors - South Florida impact window and door referral service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Impact Windows & Doors in South Florida",
    description:
      "Impact windows and doors for homes in Miami-Dade, Broward, and Palm Beach. Free estimates. Call (754) 600-4876.",
    images: ["https://floridaimpactwindowsdoors.com/images/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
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
  verification: {
    google: "i8z4IDJN5CcGSXAsJJz6ubwyHulZr2go5aKf5iJun5s",
  },
};

function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://floridaimpactwindowsdoors.com/#organization",
    name: "Florida Impact Windows & Doors",
    alternateName: "Florida Impact Windows and Doors",
    url: "https://floridaimpactwindowsdoors.com",
    logo: "https://floridaimpactwindowsdoors.com/images/logo.png",
    image: "https://floridaimpactwindowsdoors.com/images/logo.png",
    description:
      "South Florida marketing and referral service that connects homeowners with independent, state-licensed contractors for impact windows and doors.",
    telephone: "+1-754-600-4876",
    email: "info@floridaimpactwindowsdoors.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "3001 N 29th Ave Suite C",
      addressLocality: "Hollywood",
      addressRegion: "FL",
      postalCode: "33020",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.0370,
      longitude: -80.1653,
    },
    areaServed: [
      {
        "@type": "County",
        name: "Miami-Dade County",
        containedIn: { "@type": "State", name: "Florida" },
      },
      {
        "@type": "County",
        name: "Broward County",
        containedIn: { "@type": "State", name: "Florida" },
      },
      {
        "@type": "County",
        name: "Palm Beach County",
        containedIn: { "@type": "State", name: "Florida" },
      },
    ],
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    sameAs: [
      "https://www.yelp.com/biz/florida-impact-windows-and-doors-hollywood",
      "https://www.bbb.org/us/fl/hollywood/profile/window-installation/florida-impact-windows-doors-0633-92029751",
      GOOGLE_MAPS_LISTING_URL,
    ],
    hasMap: GOOGLE_MAPS_LISTING_URL,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".hero-description", "[data-speakable]"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Impact Window & Door Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Impact Windows",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Impact Window Installation",
                description:
                  "Help choosing hurricane-rated impact windows. Measuring, permitting, and installation are done by an independent, state-licensed contractor in your area.",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Impact Doors",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Impact Door Installation",
                description:
                  "Help choosing hurricane-rated impact doors, including sliding glass, French, and entry doors. A licensed contractor in your area does the installation.",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Hurricane Shutters",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Hurricane Shutter Installation",
                description:
                  "Help choosing accordion, roll-down, Bahama, and panel hurricane shutters. A licensed contractor in your area does the installation.",
              },
            },
          ],
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Florida Impact Windows & Doors",
    url: "https://floridaimpactwindowsdoors.com",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        <link rel="alternate" type="application/rss+xml" href="https://floridaimpactwindowsdoors.com/feed.xml" title="Florida Impact Windows & Doors Blog" />
        <link rel="alternate" type="text/plain" href="https://floridaimpactwindowsdoors.com/llms.txt" title="LLM-readable site info" />
        <link rel="alternate" type="text/plain" href="https://floridaimpactwindowsdoors.com/llms-full.txt" title="Full LLM context" />
        <LocalBusinessJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        <ClickTracking />
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatBot />
      </body>
    </html>
  );
}
