import type { Metadata } from "next";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { organizationJsonLd, webSiteJsonLd, SITE_URL } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    default: "MySG Lawyer | Singapore Law Firm — Probate, Employment, Litigation, Family, Criminal & WSH",
    template: "%s | MySG Lawyer",
  },
  description:
    "Singapore law firm for probate & estate administration, employment law, civil & commercial litigation, family law, criminal defence, and workplace safety & health (WSH) advice and defence.",
  metadataBase: new URL(SITE_URL),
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(webSiteJsonLd()),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
