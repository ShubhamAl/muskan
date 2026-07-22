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
  title: "Muskan Beauty Parlour | Luxury Beauty Salon & Bridal Makeup",
  description: "Experience premium beauty services at Muskan Beauty Parlour. We offer luxury hair styling, skin care, and exclusive bridal makeup packages in a sophisticated environment.",
  keywords: "luxury salon, beauty parlour, bridal makeup, hair styling, skin care, hydra facial, keratin treatment, Muskan Beauty",
  openGraph: {
    title: "Muskan Beauty Parlour | Luxury Salon",
    description: "Experience premium beauty services and exclusive bridal makeup packages.",
    type: "website",
    locale: "en_US",
    siteName: "Muskan Beauty Parlour",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muskan Beauty Parlour | Luxury Salon",
    description: "Experience premium beauty services and exclusive bridal makeup packages.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-background">
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
