import type {Metadata} from "next";
import {SITE, X_HANDLE} from "@/constants/site";

// Per-page metadata. Next replaces a parent's `openGraph`, `twitter` and
// `alternates` objects whole when a page sets its own, so every page builds
// all three here: its own canonical and share URL, the RSS link, and a share
// image. Pages without an opengraph-image file of their own get the site
// card; pages with one must pass `ownImage`, because an image set here would
// replace the generated one.

export const rssAlternate = {"application/rss+xml": `${SITE.url}/journal/rss.xml`};

export const siteCard = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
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
  // The route has its own opengraph-image file.
  ownImage?: boolean;
  article?: {published: string; modified: string; section?: string};
};

export function pageMetadata({title, absolute, description, path, socialTitle, ownImage, article}: PageMeta): Metadata {
  const url = path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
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
      ...(ownImage ? {} : {images: [siteCard]}),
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
      ...(X_HANDLE ? {creator: X_HANDLE, site: X_HANDLE} : {}),
    },
  };
}
