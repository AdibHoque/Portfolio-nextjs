import type {Metadata} from "next";
import {Anybody, Fraunces} from "next/font/google";
import "./globals.css";
import Cursor from "@/components/fx/Cursor";
import Intro from "@/components/fx/Intro";
import Motion from "@/components/fx/Motion";
import Footer from "@/components/main/Footer";
import Header from "@/components/main/Header";
import JsonLd from "@/components/JsonLd";
import {SITE, SITE_KEYWORDS, X_HANDLE} from "@/constants/site";
import {rssAlternate, siteCard} from "@/lib/meta";
import {siteGraph} from "@/lib/schema";

// Two families with two jobs. Anybody sets display and interface type; its
// width axis (50 to 150) is what the kinetic name and hover effects animate.
// Fraunces sets reading text and the italic flourishes. Both ship fallback
// metrics in Next 13.5, so neither shifts the layout as it loads.
const anybody = Anybody({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  style: ["normal", "italic"],
  variable: "--font-anybody",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

// Runs before first paint. Marks the page for motion (so animated elements
// start hidden instead of flashing), and for the intro curtain on the first
// homepage visit of a session. If the motion code never reports in, the
// classes come off after four seconds and the page shows as it is.
const bootScript = `(function(){var d=document.documentElement;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion');if(location.pathname==='/'&&!sessionStorage.getItem('intro-seen'))d.classList.add('intro');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('motion','intro')},4000)}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  themeColor: "#05070e",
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
    <html
      lang="en"
      className={`${anybody.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: bootScript}} />
      </head>
      <body className="overflow-x-hidden bg-void font-sans text-text antialiased">
        {/* Who the site is about, his brand, and the site itself. */}
        <JsonLd graph={siteGraph()} />
        <Intro />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-text focus:px-5 focus:py-2 focus:font-semibold focus:text-void"
        >
          Skip to content
        </a>
        <Header />
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
        <Cursor />
        <Motion />
      </body>
    </html>
  );
}
