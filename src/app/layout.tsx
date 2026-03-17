import type { Metadata } from "next";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { organizationJsonLd } from "@/lib/metadata";

export const metadata: Metadata = {
  title: {
    default: "MySG Lawyer | Trusted Legal Services in Singapore",
    template: "%s | MySG Lawyer",
  },
  description:
    "Experienced Singapore law firm providing expert legal services in corporate law, family law, criminal defence, and property law.",
  metadataBase: new URL("https://mysglawyer.com"),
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
      </head>
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
