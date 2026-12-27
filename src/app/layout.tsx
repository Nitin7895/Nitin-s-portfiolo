import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "../../content/site";
import SmoothScroll from "@/components/shell/SmoothScroll";

const text = Instrument_Sans({ variable: "--font-text", subsets: ["latin"], display: "swap" });
const display = Bodoni_Moda({ variable: "--font-display", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.role}`, description: site.description },
};

export const viewport: Viewport = { themeColor: "#F2EDE3", width: "device-width", initialScale: 1 };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.links.github, site.links.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Gurgaon", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <a href="#main" className="fixed left-4 top-4 z-50 -translate-y-24 bg-fg px-4 py-2 text-sm text-bg focus:translate-y-0">
          Skip to content
        </a>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
