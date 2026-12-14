import "./globals.css";
import { assetPath } from "@/lib/asset-path";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

const GTM_ID = "GTM-WQVC2M5X";

/* Fonts are the same three bluvu.video uses, served by Fontshare. */
const FONT_CSS = [
  "https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap",
  "https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap",
  "https://api.fontshare.com/v2/css?f[]=jet-brains-mono@400,500&display=swap",
];

const SITE_URL = "https://bluearcnetworks.tech";
const iconSrc = assetPath("/logos/Blue-arc.png");

export const viewport: Viewport = {
  themeColor: "#05070b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Blue Arc Networks | IT Support, Networking & Surveillance in Chico, CA",
    template: "%s | Blue Arc Networks",
  },
  description:
    "Local IT support, business Wi-Fi, structured cabling, and surveillance camera installation in Chico, CA. Same-day onsite service for Northern California businesses. Call (530) 208-9290.",
  keywords: [
    "IT support Chico CA",
    "Chico network installation",
    "structured cabling Chico",
    "surveillance camera installation Chico",
    "business Wi-Fi Chico",
    "Cat6 cabling Northern California",
    "managed IT services Chico",
    "low-voltage installation Chico",
    "onsite IT support Chico",
    "Blue Arc Networks",
  ],
  authors: [{ name: "Blue Arc Networks" }],
  creator: "Blue Arc Networks",
  publisher: "Blue Arc Networks",
  alternates: {
    canonical: "/",
  },
  category: "Information Technology Services",
  openGraph: {
    title: "Blue Arc Networks – IT, Networking & Surveillance for Chico Businesses",
    description:
      "Onsite IT support, business Wi-Fi, structured cabling, and surveillance camera installation for businesses across Chico and Northern California.",
    url: SITE_URL,
    siteName: "Blue Arc Networks",
    images: [
      {
        url: iconSrc,
        width: 1200,
        height: 630,
        alt: "Blue Arc Networks – IT support and networking in Chico, CA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blue Arc Networks – IT, Networking & Surveillance | Chico, CA",
    description:
      "Onsite IT, Wi-Fi, structured cabling, and surveillance for businesses in Chico and Northern California.",
    images: [iconSrc],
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
  icons: {
    icon: iconSrc,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}#business`,
  name: "Blue Arc Networks",
  image: `${SITE_URL}${iconSrc}`,
  url: SITE_URL,
  telephone: "+1-530-208-9290",
  email: "info@bluearcnetworks.tech",
  priceRange: "$$",
  description:
    "Onsite IT support, network installation, structured cabling, and surveillance camera systems for businesses in Chico and Northern California.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chico",
    addressRegion: "CA",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 39.7285,
    longitude: -121.8375,
  },
  areaServed: [
    { "@type": "City", name: "Chico" },
    { "@type": "City", name: "Paradise" },
    { "@type": "City", name: "Oroville" },
    { "@type": "City", name: "Durham" },
    { "@type": "City", name: "Magalia" },
    { "@type": "AdministrativeArea", name: "Butte County" },
    { "@type": "AdministrativeArea", name: "Northern California" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [] as string[],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "IT & Network Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Managed IT & Computer Support",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Network Design & Business Wi-Fi",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Server & Infrastructure Support",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Surveillance Camera Installation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Structured Cabling (Cat6 & Fiber)",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Commercial Audio / Video Installation",
        },
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        {FONT_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </body>
    </html>
  );
}
