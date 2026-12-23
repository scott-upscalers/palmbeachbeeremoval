import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { TopBar } from "@/components/TopBar";
import { AREAS_AZ } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { SERVICES } from "@/content/services";
import { PATHS } from "@/lib/paths";
import { localBusiness } from "@/lib/schema";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: `24/7 Live Bee Removal in Palm Beach County | ${BUSINESS.name}`,
    template: `%s | ${BUSINESS.name}`,
  },
  description: `Live honey bee removal, swarm collection and beehive removal in all 39 cities of Palm Beach County. Answered 24/7/365. Call ${BUSINESS.phone}.`,
  openGraph: { type: "website", siteName: BUSINESS.name, locale: "en_US" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#10331f" };

const serviceLinks = SERVICES.map((s) => ({ name: s.name, href: PATHS.service(s.slug) }));
const areaLinks = AREAS_AZ.map((a) => ({ name: a.name, href: PATHS.area(a.slug) }));

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <JsonLd data={localBusiness()} />
        <TopBar />
        <Header services={serviceLinks} areas={areaLinks} />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
