import type {Metadata} from "next";
import localFont from "next/font/local";
import "./globals.css";
import Footer from "@/components/main/Footer";
import Header from "@/components/main/Header";
import JsonLd from "@/components/JsonLd";
import {SITE, SITE_KEYWORDS, X_HANDLE} from "@/constants/site";
import {LIGHT_KEY} from "@/lib/light";
import {rssAlternate, siteCard} from "@/lib/meta";
import {siteGraph} from "@/lib/schema";

// One family, two cuts. Commissioner has a flare axis: at zero it is a plain,
// very readable sans (all text and controls), and turned all the way up its
// strokes widen toward the ends, like letters cut with scissors (names and
// titles, class `cut`). Both files are trimmed to the axes and characters the
// site uses; the licence is beside them.
const text = localFont({
  src: "./fonts/commissioner-text.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-text",
});

const cut = localFont({
  src: "./fonts/commissioner-cut.woff2",
  weight: "600 900",
  display: "swap",
  variable: "--font-cut",
});

// Runs before first paint, so a visitor who chose night never sees a flash
// of day.
const bootScript = `try{if(localStorage.getItem("${LIGHT_KEY}")==="night")document.documentElement.dataset.light="night"}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  themeColor: "#a9c8da",
  authors: [{name: SITE.name, url: SITE.url}],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: SITE_KEYWORDS,
  // No canonical here: it would be inherited by every page without its own,
  // the 404 included. Each page sets one through lib/meta.ts.
  alternates: {types: rssAlternate},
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
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [siteCard],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    ...(X_HANDLE ? {creator: X_HANDLE, site: X_HANDLE} : {}),
  },
  // Icons come from files beside this layout: favicon.ico, icon.svg and
  // apple-icon.png, all drawn from the mark in components/Logo.tsx.
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${text.variable} ${cut.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: bootScript}} />
      </head>
      <body className="room room-paper">
        {/* Who the site is about, his brand, and the site itself. */}
        <JsonLd graph={siteGraph()} />
        <a
          href="#main"
          className="btn sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:inline-flex focus:px-6 focus:py-3"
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
