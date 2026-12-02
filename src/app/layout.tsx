import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { absoluteUrl, brand, contact, siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Narvya Jewellers",
    template: "%s · Narvya Jewellers",
  },
  description: brand.seoDescription,
  applicationName: brand.name,
  keywords: [...brand.searchNames, "Indian jewellery", "jewellery online"],
  authors: [{ name: brand.name, url: absoluteUrl("/") }],
  creator: brand.name,
  publisher: brand.name,
  category: "shopping",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: brand.name,
    title: brand.name,
    description: brand.seoDescription,
    url: absoluteUrl("/"),
    images: [{ url: brand.logo, alt: "Narvya Jewellers logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.name,
    description: brand.seoDescription,
    images: [brand.logo],
  },
  icons: { icon: brand.logo },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#003B2B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteUrl = absoluteUrl("/");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "JewelryStore",
        "@id": `${siteUrl}#store`,
        name: brand.name,
        alternateName: brand.searchNames.filter((name) => name !== brand.name),
        description: brand.seoDescription,
        url: siteUrl,
        logo: absoluteUrl(brand.logo),
        image: absoluteUrl(brand.logo),
        ...(contact.email ? { email: contact.email } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        name: brand.name,
        alternateName: brand.shortName,
        url: siteUrl,
        publisher: { "@id": `${siteUrl}#store` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${absoluteUrl("/search")}?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="absolute left-4 top-0 z-[80] -translate-y-full bg-gold px-4 py-2 text-narvya focus:translate-y-4">
          Skip to content
        </a>
        <Providers>
          <AnnouncementBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
