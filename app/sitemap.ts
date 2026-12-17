import type {MetadataRoute} from "next";
import {SITE} from "@/constants/site";
import {getPosts, topics} from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const latest = posts[0]?.updated ?? posts[0]?.date;

  return [
    {url: `${SITE.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1},
    {
      url: `${SITE.url}/journal`,
      lastModified: latest ? new Date(latest) : new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...posts.map((p) => ({
      url: `${SITE.url}/journal/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...topics.map((t) => {
      const newest = posts.find((p) => p.topic === t.id);
      return {
        url: `${SITE.url}/journal/topic/${t.id}`,
        ...(newest ? {lastModified: new Date(newest.updated ?? newest.date)} : {}),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      };
    }),
    {url: `${SITE.url}/disclosure`, changeFrequency: "yearly", priority: 0.3},
    {url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.3},
  ];
}
