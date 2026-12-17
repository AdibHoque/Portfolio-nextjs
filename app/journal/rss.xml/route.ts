import {SITE} from "@/constants/site";
import {getPosts, topicById} from "@/lib/journal";

// Static RSS 2.0 feed of the journal, built at build time.
export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const posts = getPosts();
  const items = posts
    .map((p) => {
      const url = `${SITE.url}/journal/${p.slug}`;
      return `    <item>
      <title>${escape(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(p.description)}</description>
      <category>${escape(topicById(p.topic)?.label ?? p.topic)}</category>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${SITE.name}: Journal`)}</title>
    <link>${SITE.url}/journal</link>
    <atom:link href="${SITE.url}/journal/rss.xml" rel="self" type="application/rss+xml" />
    <description>${escape(SITE.journal.intro)}</description>
    <language>en</language>
${posts[0] ? `    <lastBuildDate>${new Date(`${posts[0].date}T12:00:00Z`).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {"Content-Type": "application/rss+xml; charset=utf-8"},
  });
}
