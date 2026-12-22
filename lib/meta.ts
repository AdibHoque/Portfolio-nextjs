import type {Metadata} from "next";
import {SITE, X_HANDLE} from "@/constants/site";

// Per-page metadata. Next replaces a parent's `openGraph`, `twitter` and
// `alternates` objects whole when a page sets its own, so every page builds
// all three here: its own canonical and share URL, the RSS link, and a share
// image. A page with a share card of its own (an `opengraph-image/route.tsx`
// beside it) names it in `imageAlt`; every other page gets the site card.

export const rssAlternate = {"application/rss+xml": `${SITE.url}/blog/rss.xml`};

// Apps that have shown a link remember its picture by address. Raise this
// when the share cards change, and they fetch the new ones.
const CARDS = "?v=2";

export const siteCard = {
  url: `/opengraph-image${CARDS}`,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${SITE.name}, ${SITE.jobTitle}`,
};

type PageMeta = {
  // The <title>. The layout's template adds " | Adib Hoque" unless
  // `absolute` is set.
  title: string;
  absolute?: boolean;
  description: string;
  // Starts with "/".
  path: string;
  // Share title, if it should differ from `title` plus the site name.
  socialTitle?: string;
  // Alt text for the page's own share card, at `<path>/opengraph-image`.
  imageAlt?: string;
  article?: {published: string; modified: string; section?: string};
};

export function pageMetadata({title, absolute, description, path, socialTitle, imageAlt, article}: PageMeta): Metadata {
  const url = path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
  const image = imageAlt
    ? {...siteCard, url: `${path}/opengraph-image${CARDS}`, type: "image/png", alt: imageAlt}
    : siteCard;
  const shareTitle = socialTitle ?? (absolute ? title : `${title} | ${SITE.name}`);

  return {
    title: absolute ? {absolute: title} : title,
    description,
    alternates: {canonical: path, types: rssAlternate},
    openGraph: {
      siteName: SITE.name,
      locale: SITE.locale,
      url,
      title: shareTitle,
      description,
      images: [image],
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.published,
            modifiedTime: article.modified,
            authors: [SITE.url],
            section: article.section,
          }
        : {type: "website" as const}),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
      ...(X_HANDLE ? {creator: X_HANDLE, site: X_HANDLE} : {}),
    },
  };
}
