import {SITE, ownedProfiles} from "@/constants/site";
import type {Post} from "@/lib/journal";

// Schema.org building blocks. Every page's JSON-LD points at the same Person,
// WebSite, Brand and Blog by @id, so search engines and AI assistants read
// one connected graph: who Adib is, what the site is, what he makes.

export const ids = {
  person: `${SITE.url}/#person`,
  website: `${SITE.url}/#website`,
  brand: `${SITE.url}/#velvet-and-vanity`,
  profile: `${SITE.url}/#profile`,
  blog: `${SITE.url}/journal#blog`,
};

// The author by @id, with the name and URL repeated so a parser that reads
// one JSON-LD block at a time still sees who it is.
export const authorRef = {"@type": "Person", "@id": ids.person, name: SITE.name, url: `${SITE.url}/`};

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE.url}${path}`);

// On every page, from the root layout.
export function siteGraph() {
  return [
    {
      "@type": "Person",
      "@id": ids.person,
      name: SITE.name,
      url: `${SITE.url}/`,
      image: abs("/opengraph-image"),
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      email: `mailto:${SITE.email}`,
      hasOccupation: SITE.roles.map((name) => ({"@type": "Occupation", name})),
      knowsAbout: SITE.knowsAbout,
      brand: {"@id": ids.brand},
      sameAs: ownedProfiles.map((p) => p.href),
    },
    {
      "@type": "Brand",
      "@id": ids.brand,
      name: SITE.velvet.name,
      description: SITE.velvet.line,
      url: SITE.socials.pinterest || abs("/journal"),
      ...(SITE.socials.pinterest ? {sameAs: [SITE.socials.pinterest]} : {}),
    },
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: `${SITE.url}/`,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: {"@id": ids.person},
      about: {"@id": ids.person},
    },
  ];
}

export function breadcrumbs(trail: {name: string; path: string}[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

// A post as a reference inside a list (the blog, a topic page).
export function postRef(p: Post) {
  const url = abs(`/journal/${p.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: p.title,
    description: p.description,
    url,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    author: authorRef,
  };
}

// Serialized for a <script type="application/ld+json">. "<" is escaped so no
// string in the data can close the script tag.
export function jsonLd(graph: object[]) {
  return JSON.stringify({"@context": "https://schema.org", "@graph": graph}).replace(/</g, "\\u003c");
}
