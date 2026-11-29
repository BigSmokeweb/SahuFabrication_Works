import type { Metadata } from "next";
import { Header, Footer } from "@/components/shell";
import "./globals.css";
import { headers } from "next/headers";
const origin = process.env.SITE_URL;
export const metadata: Metadata = {
  title: {
    default: "Sahu Fabrication Works | Louis Wadi, Thane West",
    template: "%s | Sahu Fabrication Works",
  },
  description:
    "Explore rolling shutters, fabricated gates, safety doors, aluminium windows and custom fabrication in Thane West. Discuss your requirements with Sahu Fabrication Works.",
  ...(origin
    ? { metadataBase: new URL(origin), alternates: { canonical: "./" } }
    : {}),
  robots:
    process.env.VERCEL_ENV === "production"
      ? { index: true, follow: true }
      : { index: false, follow: false },
  openGraph: {
    title: "Sahu Fabrication Works",
    description: "Shutters, gates and aluminium fabrication in Thane West.",
    ...(origin ? { url: "./" } : {}),
    siteName: "Sahu Fabrication Works",
    images: [{
      url: "/images/hero.webp",
      width: 1752,
      height: 897,
      alt: "Rolling shutter fabrication concept for Sahu Fabrication Works",
    }],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahu Fabrication Works",
    description: "Shutters, gates and aluminium fabrication in Thane West.",
    images: ["/images/hero.webp"],
  },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await headers();
  return (
    <html lang="en-IN">
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
