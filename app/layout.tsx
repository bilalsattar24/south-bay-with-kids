import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { MetaPixel } from "@/components/MetaPixel";
import { MetaPixelScript } from "@/components/MetaPixelScript";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { metaPixelId } from "@/lib/meta-pixel";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "South Bay with Kids",
    template: "%s · South Bay with Kids",
  },
  description:
    "Wednesday finds for parents in the South Bay (Torrance and nearby, plus outings within about an hour).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pixelId = metaPixelId();

  return (
    <html lang="en" className={`${fraunces.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        {pixelId ? <MetaPixelScript pixelId={pixelId} /> : null}
        {children}
        <Analytics />
        <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
        {pixelId ? <MetaPixel /> : null}
      </body>
    </html>
  );
}
