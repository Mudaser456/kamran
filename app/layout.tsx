import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { getContent } from "@/lib/content";

const anton = localFont({
  src: "../public/fonts/anton-latin.ttf",
  variable: "--font-anton",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../public/fonts/inter-regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/inter-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

/* Responsive viewport: no horizontal scaling, no user zoom lock */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const content = await getContent();
  return {
    title: content.settings.siteTitle,
    description: content.settings.siteDescription,
    keywords: [
      "EverestEcom",
      "e-commerce",
      "Shopify development",
      "eBay",
      "Amazon",
      "TikTok Shop",
      "digital marketing",
      "SEO",
      "web development",
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
