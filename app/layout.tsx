import type {Metadata} from "next";
import {Archivo, Literata} from "next/font/google";
import "./globals.css";
import Footer from "@/components/main/Footer";
import Header from "@/components/main/Header";
import {SITE, SITE_KEYWORDS, ownedProfiles} from "@/constants/site";

// Two families with two jobs. Archivo (with its width axis) sets display and
// interface type: expanded for the name and titles, normal for UI. Literata
// sets everything meant to be read. Both ship fallback metrics in Next 13.5,
// so neither shifts the layout as it loads (Schibsted Grotesk, Instrument Sans
// and Newsreader do not, which is why they aren't used).
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-archivo",
});

const literata = Literata({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-literata",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  themeColor: "#2A0E1C",
  authors: [{name: SITE.name, url: SITE.url}],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: "/",
    types: {"application/rss+xml": `${SITE.url}/journal/rss.xml`},
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: "@AdibHoque",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

// Person + WebSite structured data: who the site is about, which profiles
// are the same person, and what they do.
function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: SITE.name,
        url: SITE.url,
        image: `${SITE.url}/opengraph-image`,
        jobTitle: SITE.jobTitle,
        description: SITE.description,
        email: `mailto:${SITE.email}`,
        sameAs: ownedProfiles.map((p) => p.href),
        knowsAbout: SITE.knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: {"@id": `${SITE.url}/#person`},
        about: {"@id": `${SITE.url}/#person`},
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
    />
  );
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${archivo.variable} ${literata.variable}`}>
      <body className="overflow-x-hidden bg-blush font-sans text-ink antialiased">
        <StructuredData />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-rose focus:px-5 focus:py-2 focus:text-velvet"
        >
          Skip to content
        </a>
        <Header />
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
