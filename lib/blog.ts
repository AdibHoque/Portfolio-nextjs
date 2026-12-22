import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {Marked, Renderer} from "marked";
import type {Paper} from "@/constants/paper";
import {amazonLink, isAmazon, withAmazonTag} from "@/lib/affiliate";

// ── Topics ─────────────────────────────────────────────────────────────
// A post belongs to exactly one topic. The id is the URL segment under
// /blog/topic/ and the name of the topic's drawing, public/covers/<id>.svg;
// `paper` is the colour of its covers and pages.
export const topics = [
  {
    id: "beauty",
    label: "Beauty",
    paper: "lilac",
    blurb: "Vanity favorites and gift ideas for Velvet & Vanity readers.",
    title: "Beauty gift ideas and vanity favorites",
    description:
      "Beauty gift ideas and vanity favorites from Velvet & Vanity: small, giftable picks with a note on who each one suits, and every affiliate link marked.",
  },
  {
    id: "home",
    label: "Home",
    paper: "butter",
    blurb: "Cozy decor, shelf styling and small things that change a room.",
    title: "Cozy home decor picks and gift ideas",
    description:
      "Cozy home decor picks from Velvet & Vanity: candlelight, table styling, shelf ideas and small gifts that make a room feel warmer.",
  },
  {
    id: "ai-tools",
    label: "AI tools",
    paper: "sky",
    blurb: "The tools I build and film with, and what each one is good for.",
    title: "AI tools for building apps and making videos",
    description:
      "The AI tools Adib Hoque uses to build apps and websites, make video ads and run a Pinterest brand, and what each one is good for.",
  },
  {
    id: "making-films",
    label: "Making films",
    paper: "coral",
    blurb: "How I make videos and ads with AI, step by step.",
    title: "How to make videos and ads with AI",
    description:
      "How Adib Hoque makes video ads and films with AI, step by step: from a short brief to a finished file for Reels, TikTok and YouTube.",
  },
  {
    id: "affiliate-notes",
    label: "Affiliate notes",
    paper: "sage",
    blurb: "What I’ve learned running an affiliate brand on Pinterest.",
    title: "Affiliate marketing on Pinterest",
    description:
      "What Adib Hoque has learned running Velvet & Vanity, an affiliate brand on Pinterest: the rules, the disclosures and what to check before the first pin.",
  },
] as const satisfies readonly {paper: Paper; [key: string]: string}[];

export type TopicId = (typeof topics)[number]["id"];

export function topicById(id: string) {
  return topics.find((t) => t.id === id);
}

// ── Posts ──────────────────────────────────────────────────────────────
// One Markdown file per post in content/blog. The file name is the slug.
// Frontmatter: title, description, date (YYYY-MM-DD), topic, affiliate
// (true if any link earns a commission), and optional updated, products and
// faq. A line that is exactly [[product:<id>]] renders that product's card.

export interface Product {
  id: string;
  name: string;
  brand?: string;
  // Amazon ASIN; the link is built with the store ID. Or `url`: the exact
  // link to use, such as the full amazon.com affiliate link Amazon generated
  // for a pin (it is kept as is; the store ID is added only if missing), or a
  // link to any other merchant.
  asin?: string;
  url?: string;
  merchant: string;
  note: string;
  // The Velvet & Vanity pin for this product: the pin graphic (saved under
  // public/blog/<slug>/ at its real pixel size) and the pin's Pinterest page.
  pin?: Pin;
}

export interface Pin {
  image: string;
  width: number;
  height: number;
  alt: string;
  url: string;
}

// Short questions and plain-text answers shown at the end of a post and
// sent to search engines and AI assistants as FAQPage data.
export interface Faq {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  topic: TopicId;
  affiliate: boolean;
  products: Product[];
  faq: Faq[];
  body: string;
  words: number;
  readingMinutes: number;
}

const DIR = path.join(process.cwd(), "content", "blog");

function readPost(file: string): Post {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const {data, content} = matter(raw);

  if (!topicById(data.topic)) {
    throw new Error(`content/blog/${file}: unknown topic "${data.topic}"`);
  }

  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: smarten(String(data.title)),
    description: smarten(String(data.description)),
    // gray-matter turns bare YAML dates into Date objects; keep the string.
    date: toISODate(data.date),
    updated: data.updated ? toISODate(data.updated) : undefined,
    topic: data.topic,
    affiliate: Boolean(data.affiliate),
    products: ((data.products ?? []) as Product[]).map((p) => ({
      ...p,
      name: smarten(p.name),
      note: smarten(p.note),
      pin: p.pin ? {...p.pin, alt: smarten(p.pin.alt)} : undefined,
    })),
    faq: ((data.faq ?? []) as Faq[]).map((f) => ({q: smarten(f.q), a: smarten(f.a)})),
    body: content,
    words,
    readingMinutes: Math.max(1, Math.round(words / 220)),
  };
}

function toISODate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

// Newest first. Read once per build.
let cache: Post[] | null = null;
export function getPosts(): Post[] {
  if (cache) return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readPost)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return cache;
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

// The products in a post that have a Velvet & Vanity pin.
export function pinned(post: Post): (Product & {pin: Pin})[] {
  return post.products.filter((p): p is Product & {pin: Pin} => Boolean(p.pin));
}

// Where a product's card sits on the post page.
export const productAnchor = (p: Product) => `pick-${p.id}`;

export function productHref(p: Product): string {
  if (p.url) return withAmazonTag(p.url);
  if (p.asin) return amazonLink(p.asin);
  throw new Error(`Product "${p.id}" needs an asin or a url`);
}

// ── Rendering ──────────────────────────────────────────────────────────
// Curly quotes and apostrophes, so posts can be written with plain keys.
export function smarten(s: string): string {
  return s
    .replace(/(^|[\s([{\u2013\u2014-])"/g, "$1\u201C")
    .replace(/"/g, "\u201D")
    .replace(/(^|[\s([{\u2013\u2014-])'/g, "$1\u2018")
    .replace(/'/g, "\u2019");
}

// "## 2. Write the *script*" -> "2-write-the-script"
const slugify = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/['\u2019]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// The post's main headings, for the contents list. Their ids match the ones
// the renderer below gives them.
export function outline(post: Post): {id: string; text: string}[] {
  return Array.from(post.body.matchAll(/^## (.+)$/gm), ([, h]) => ({
    id: slugify(h),
    text: smarten(h.replace(/[*_`]/g, "")),
  }));
}

// Headings get an id so they can be linked to. Links leave the site in a new
// tab; affiliate links are marked sponsored so
// search engines don't read them as editorial endorsements. Quotes are
// curled in plain text only, never in code or link targets.
const md = new Marked({
  gfm: true,
  walkTokens(token) {
    if (token.type === "text" && !("tokens" in token && token.tokens)) {
      token.text = smarten(token.text);
    }
  },
  renderer: {
    heading({tokens, depth, text}) {
      return `<h${depth} id="${slugify(text)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
    // Wide tables scroll inside their own box on small screens.
    table(token) {
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="Table">${Renderer.prototype.table.call(this, token)}</div>\n`;
    },
    link({href, title, tokens}) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href);
      const amazon = external && isAmazon(href);
      const finalHref = amazon ? withAmazonTag(href) : href;
      const rel = amazon ? "sponsored nofollow noopener" : external ? "noopener" : "";
      const attrs = [
        `href="${escapeAttr(finalHref)}"`,
        title ? `title="${escapeAttr(title)}"` : "",
        external ? `target="_blank"` : "",
        rel ? `rel="${rel}"` : "",
      ]
        .filter(Boolean)
        .join(" ");
      return `<a ${attrs}>${text}</a>`;
    },
  },
});

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export type Segment = {kind: "html"; html: string} | {kind: "product"; product: Product};

// Splits a post body into Markdown chunks and product cards, in order.
export function renderBody(post: Post): Segment[] {
  const parts = post.body.split(/^\[\[product:([a-z0-9-]+)\]\]\s*$/m);
  const segments: Segment[] = [];
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      const product = post.products.find((p) => p.id === part);
      if (!product) {
        throw new Error(`${post.slug}: [[product:${part}]] has no matching product`);
      }
      segments.push({kind: "product", product});
    } else if (part.trim()) {
      segments.push({kind: "html", html: md.parse(part) as string});
    }
  });
  return segments;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
