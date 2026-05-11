import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SmoothScroll } from "@/animations/SmoothScroll";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-display" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://capl.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CAPL - Sustainable Ethanol & Green Energy Manufacturing",
    template: "%s | CAPL"
  },
  description:
    "Cuttack Agrivet Private Limited is building a cleaner energy future through sustainable ethanol manufacturing, biofuel innovation, and agricultural empowerment.",
  openGraph: {
    title: "CAPL - Powering a Greener Tomorrow",
    description:
      "Premium ethanol manufacturing and sustainable energy company focused on green production and agricultural empowerment.",
    url: siteUrl,
    siteName: "CAPL",
    images: ["/opengraph-image"],
    type: "website"
  },
  twitter: {
    card: "summary_large_image"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable} font-sans`}>
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
