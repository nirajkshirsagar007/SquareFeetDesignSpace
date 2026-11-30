import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { siteImages } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://squarefeetdesignspace.com"),
  title: {
    default: "Square Feet Architect — Architecture & Construction",
    template: "%s | Square Feet Architect",
  },
  description:
    "Square Feet Architect is an architecture and construction company delivering precision-built spaces across India.",
  keywords: [
    "architecture",
    "construction",
    "interior design",
    "India",
    "Square Feet Architect",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Square Feet Architect",
    title: "Square Feet Architect — Architecture & Construction",
    description:
      "Architecture, engineering, and construction delivered with precision.",
    images: [{ url: siteImages.hero.src, alt: siteImages.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Square Feet Architect",
    description:
      "Architecture, engineering, and construction delivered with precision.",
    images: [siteImages.hero.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-dvh flex-col bg-canvas text-ink antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}