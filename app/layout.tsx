import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const SITE_URL = "https://savoria-brooklyn.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Savoria — Trattoria al Fuoco, Brooklyn",
    template: "%s | Savoria Brooklyn",
  },
  description:
    "Savoria is a thirty-two seat dining room serving a seasonal Mediterranean menu built around the wood-fired hearth. Reserve a table on Atlantic Avenue, Brooklyn.",
  keywords: [
    "Brooklyn restaurant",
    "Italian restaurant Brooklyn",
    "wood fired hearth Brooklyn",
    "Savoria",
    "trattoria Brooklyn",
    "Atlantic Avenue dining",
    "hearth cooking NYC",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Savoria",
    title: "Savoria — Trattoria al Fuoco, Brooklyn",
    description:
      "A seasonal Mediterranean menu built around the wood-fired hearth. Thirty-two seats on Atlantic Avenue, Brooklyn.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Savoria — Trattoria al Fuoco, Brooklyn",
    description:
      "A seasonal Mediterranean menu built around the wood-fired hearth. Thirty-two seats on Atlantic Avenue, Brooklyn.",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Savoria",
  description:
    "A thirty-two seat dining room serving a seasonal Mediterranean menu built around the wood-fired hearth.",
  url: SITE_URL,
  telephone: "+17185550132",
  priceRange: "$$$",
  servesCuisine: ["Italian", "Mediterranean", "Wood-Fired"],
  hasMenu: `${SITE_URL}/menu`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "400 Atlantic Avenue",
    addressLocality: "Brooklyn",
    addressRegion: "NY",
    postalCode: "11217",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.6861,
    longitude: -73.9857,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "17:30",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "16:00",
      closes: "21:00",
    },
  ],
  acceptsReservations: "True",
  reservationUrl: `${SITE_URL}/#reserve`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className="font-body bg-paper text-ink antialiased">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
