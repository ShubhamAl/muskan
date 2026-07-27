import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import { Toaster } from "sonner";

const playfair = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base URL for resolving relative URLs in metadata
  // Essential for correctly generating absolute URLs for Open Graph and Twitter images
  // Follows Next.js best practices for setting a definitive base URL
  metadataBase: new URL("https://muskan-dth9.vercel.app"),

  // Title object enables dynamic SEO-friendly titles across the app
  // 'default' provides a fallback for pages without a specific title
  // 'template' automatically formats titles on child pages (e.g., "Services | Muskan...")
  title: {
    default: "Muskan Beauty Parlour | Luxury Beauty Salon & Bridal Makeup",
    template: "%s | Muskan Beauty Parlour",
  },

  // Description optimized for Local SEO (under 160 chars for ideal SERP display)
  // Highlights target audience (women), key services, and specific location (Diva, Thane)
  // Crucial for improving click-through rates from search engine results pages
  description: "Muskan Beauty Parlour in Diva, Thane offers premium bridal makeup, hair styling, and skin care. Experience luxury beauty services tailored for women.",

  // NOTE: The 'keywords' property has been intentionally omitted.
  // Modern search engines like Google no longer use the 'keywords' meta tag for ranking.
  // Instead, they rely on the actual content, context, and semantics of the page.

  // General application details
  // applicationName helps with PWA and general app identification
  // creator/publisher attributes provide authority and ownership signals
  // category helps search engines classify the business niche
  applicationName: "Muskan Beauty Parlour",
  creator: "Muskan Beauty Parlour",
  publisher: "Muskan Beauty Parlour",
  category: "Beauty Salon",

  // Advanced Routing & Canonical URLs
  // 'alternates' defines the canonical URL to prevent duplicate content issues.
  // Resolves against metadataBase -> https://muskan-dth9.vercel.app/
  alternates: {
    canonical: "/",
  },

  // Security and Browser Behavior
  // 'referrer' controls how much referrer info is passed along with requests
  referrer: "origin-when-cross-origin",
  // 'formatDetection' prevents iOS/Edge from automatically turning phone numbers/addresses into unstyled links
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Open Graph metadata for rich social sharing (Facebook, WhatsApp, LinkedIn, etc.)
  // Enhances link visibility and engagement when shared on social platforms
  // Using explicit locale, siteName, and type improves context for social crawlers
  openGraph: {
    title: "Muskan Beauty Parlour | Luxury Salon in Diva, Thane",
    description: "Muskan Beauty Parlour in Diva, Thane offers premium bridal makeup, hair styling, and skin care. Experience luxury beauty services tailored for women.",
    url: "https://muskan-dth9.vercel.app",
    siteName: "Muskan Beauty Parlour",
    locale: "en_IN",
    type: "website",
  },

  // Twitter card metadata for optimal presentation on Twitter/X
  // 'summary_large_image' ensures shared links have an expansive, engaging preview
  twitter: {
    card: "summary_large_image",
    title: "Muskan Beauty Parlour | Luxury Salon in Diva, Thane",
    description: "Muskan Beauty Parlour in Diva, Thane offers premium bridal makeup, hair styling, and skin care. Experience luxury beauty services tailored for women.",
  },

  // Favicon and App Icon configuration
  // Next.js best practice for explicitly named icon files (e.g., android-chrome, apple-touch-icon).
  // These files should be placed in the public/ directory.
  // Note: For Next.js App Router, you can also place 'favicon.ico', 'icon.png', and 'apple-icon.png' 
  // directly in the app/ directory without this config, but explicit config guarantees support for all requested names.
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // JSON-LD Structured Data for Local SEO (BeautySalon & WebSite)
  // Follows Google Search Central and Schema.org recommendations.
  // Using @graph to link the WebSite and the LocalBusiness entities together.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://muskan-dth9.vercel.app/#website",
        url: "https://muskan-dth9.vercel.app",
        name: "Muskan Beauty Parlour",
        description: "Muskan Beauty Parlour in Diva, Thane offers premium bridal makeup, hair styling, and skin care.",
        publisher: {
          "@id": "https://muskan-dth9.vercel.app/#organization",
        },
      },
      {
        "@type": "BeautySalon", // Most specific type for Beauty Parlour
        "@id": "https://muskan-dth9.vercel.app/#organization",
        name: "Muskan Beauty Parlour",
        url: "https://muskan-dth9.vercel.app",
        logo: "https://muskan-dth9.vercel.app/logo.png",
        image: "https://muskan-dth9.vercel.app/logo.png",
        description: "Experience luxury beauty services tailored for women in Diva, Thane.",
        
        // --- PLACEHOLDERS FOR MISSING BUSINESS INFO ---
        // TODO: Add full street address
        address: {
          "@type": "PostalAddress",
          streetAddress: "", // e.g., "Shop No. 1, Main Road"
          addressLocality: "Diva, Thane",
          addressRegion: "Maharashtra",
          postalCode: "", // e.g., "400612"
          addressCountry: "IN",
        },
        // TODO: Add Latitude & Longitude
        geo: {
          "@type": "GeoCoordinates",
          latitude: "", 
          longitude: "",
        },
        // TODO: Add Phone Number (include country code like +91)
        telephone: "",
        // TODO: Add Price Range (e.g., "$$", "₹₹")
        priceRange: "₹₹",
        // TODO: Add Google Maps URL
        hasMap: "",
        // TODO: Add Social Media Links
        sameAs: [
          // "https://instagram.com/...",
          // "https://facebook.com/..."
        ],
        // TODO: Add Accurate Opening Hours
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
            ],
            opens: "10:00",
            closes: "20:00",
          }
        ],
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-background">
        {/* Inject JSON-LD Structured Data directly into the DOM */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
