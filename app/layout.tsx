import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Noorwood | Handmade wooden furniture", template: "%s | Noorwood" },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#101c18" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-noor px-5 py-3 font-medium text-ink focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
