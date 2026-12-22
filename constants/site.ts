// Central site data: identity, profiles, SEO, and every piece of homepage
// copy. Copy edits belong here, not in components. Every SEO surface (layout
// metadata, JSON-LD, sitemap, manifest, OG image, RSS) reads from this file.
//
// Keep the copy broad and easy to understand: what Adib does and for whom,
// not niche labels.

export const SITE = {
  name: "Adib Hoque",
  // Absolute origin, no trailing slash. Used as metadataBase and in every
  // absolute URL (canonical, sitemap, JSON-LD @id, RSS).
  url: "https://adibhoque.me",
  title: "Adib Hoque: AI Builder, Content Creator & Affiliate Marketer",
  jobTitle: "AI builder, content creator and affiliate marketer",
  // The three roles, in the order the page presents them.
  roles: ["AI Builder", "Content Creator", "Affiliate Marketer"],
  description:
    "Adib Hoque builds apps and websites with AI, creates video content and ads, and runs an affiliate brand with honest product picks.",
  // Terse line for social cards and the footer.
  tagline: "AI builder, content creator and affiliate marketer.",
  email: "adibhoque04@gmail.com",
  locale: "en_US",

  // Amazon Associates store ID, appended to every Amazon product link in the
  // blog (see lib/affiliate.ts). It is public by nature: it appears in
  // every affiliate link.
  amazonTag: "adibhoque04-20",
  // Amazon's Operating Agreement requires this exact sentence.
  amazonDisclosure: "As an Amazon Associate I earn from qualifying purchases.",

  // Real, owned profiles only. They feed the footer and JSON-LD `sameAs`.
  // Leave a value empty to hide it everywhere.
  socials: {
    github: "https://github.com/AdibHoque",
    linkedin: "https://www.linkedin.com/in/adib-hoque",
    x: "https://x.com/AdibHoque04",
    pinterest: "https://www.pinterest.com/Velvet_and_Vanity/",
    youtube: "https://www.youtube.com/@adibhoque",
    facebook: "https://www.facebook.com/adibhoque04/",
  },

  knowsAbout: [
    "AI-assisted software development",
    "Web development",
    "Claude Code",
    "Lovable",
    "AI video production",
    "Video advertising",
    "Content creation",
    "Affiliate marketing",
    "Pinterest marketing",
  ],

  // ── Homepage copy ─────────────────────────────────────────────────────
  hero: {
    lede: "I build apps with AI, create videos that stop the scroll, and recommend products people are glad they bought.",
    primary: {label: "See my work", href: "/#work"},
    secondary: {label: "Read the blog", href: "/blog"},
    // One real piece of work for each thing he does, pinned up in the hero.
    prints: {
      app: {
        label: "Apps",
        href: "/#work",
        image: "/ProjectImages/CognitionIreland.webp",
        alt: "The Cognition Ireland website, one of the sites I built",
      },
      film: {
        label: "Films",
        href: "/#films",
        image: "/work/ads/salon-ad.webp",
        alt: "A frame from a salon ad: a woman smiling into a mirror ringed with bulbs",
      },
      pin: {
        label: "Picks",
        href: "/#picks",
        image: "/blog/beauty-gift-ideas-clinique-bumble-and-bumble/bumble-and-bumble-invisible-oil-pin.jpg",
        alt: "A Velvet & Vanity pin for a hair oil",
      },
    },
  },

  // The three roles, each with what it makes and the AI tools it uses.
  hats: {
    title: "I wear three hats",
    intro: "Each job has its own set of AI tools. They change every few months, so the real skill is knowing which one to reach for.",
  },
  abilities: [
    {
      id: "build",
      role: "AI Builder",
      title: "Apps and websites, built with AI",
      line: "I plan the product, direct AI agents to build it, and review every screen until it’s ready for real customers.",
      makes: "Websites, web apps, online stores, landing pages",
      tools: ["Claude Code", "Lovable", "v0", "Codex"],
      link: {label: "See the apps", href: "/#work"},
    },
    {
      id: "create",
      role: "Content Creator",
      title: "Videos and ads that get watched",
      line: "Scripts, visuals, voiceover and edit, all made with AI and cut for Reels, TikTok and YouTube.",
      makes: "Video ads, short films, voiceovers, social content",
      tools: ["Higgsfield", "Seedance", "GPT Image", "ElevenLabs", "ffmpeg"],
      link: {label: "Watch the films", href: "/#films"},
    },
    {
      id: "publish",
      role: "Affiliate Marketer",
      title: "Product picks people trust",
      line: "Gift guides and recommendations on my blog and Pinterest, with every affiliate link clearly marked.",
      makes: "Gift guides, product picks, Pinterest pins, blog posts",
      tools: ["Pinterest", "InsightPins", "Buffer"],
      link: {label: "Browse the picks", href: "/#picks"},
    },
  ],

  // Directing AI, shown as a real sequence. The prompt is the brief behind
  // the featured project.
  process: {
    title: "Prompt to product",
    intro: "I don’t just use AI. I direct it, the way a creative director runs a team.",
    prompt:
      "Build a website for a video-ad studio. Show the ads, explain the pricing, and let customers start a project on WhatsApp.",
    steps: [
      {name: "Brief", line: "Turn an idea into a clear plan: who it’s for, what it does, how it should feel."},
      {name: "Direct", line: "AI agents write the code and make the assets, guided one decision at a time."},
      {name: "Review", line: "Test every screen and every word, and send back anything that isn’t right."},
      {name: "Launch", line: "Ship it on a real domain, ready for real customers."},
    ],
  },

  work: {
    title: "Selected work",
    intro: "Products I planned, directed and shipped with AI agents.",
    archiveTitle: "Before AI",
    archiveIntro: "Apps I wrote line by line in React, Next.js, TypeScript, Node.js and MongoDB. They’re why I know what to ask an agent for, and what to send back.",
  },

  films: {
    title: "Ads and films",
    intro: "Video ads for local businesses, made without a camera crew. Every frame is generated, voiced and edited with AI, starting from the photos a business already has.",
    more: "I also write and produce longer, story-driven videos for YouTube and social media.",
  },

  velvet: {
    name: "Velvet & Vanity",
    line: "My Pinterest brand for beauty and home finds. Every pin leads to a guide here that says plainly which links earn me a commission.",
  },

  journal: {
    title: "Blog",
    intro: "Gift guides, product picks and notes on the AI tools I use. Affiliate links are always marked.",
  },

  about: {
    title: "About",
    statement:
      "I’ve been making things on the internet since 2019, first by writing every line of code myself, now by directing AI. Today I run a build practice, a content studio and an affiliate brand at the same time. The tools do the heavy lifting. I bring the ideas, the taste and the final call.",
  },

  contact: {
    title: "Let’s make something people remember",
    line: "An app, an ad or a collaboration: tell me about it and I’ll reply within a day.",
  },
} as const;

// Name first: ranking for "Adib Hoque" is the goal, alongside the roles.
export const SITE_KEYWORDS: string[] = [
  "Adib Hoque",
  "Adib Hoque AI",
  "Adib Hoque content creator",
  "Adib Hoque affiliate marketer",
  "AI builder",
  "AI app developer",
  "AI video ads",
  "content creator",
  "affiliate marketing",
  "Velvet & Vanity",
  "gift ideas",
  "beauty gift ideas",
];

// "@handle" for X cards, read from the profile URL. Undefined if X is empty.
export const X_HANDLE = SITE.socials.x
  ? `@${SITE.socials.x.replace(/\/+$/, "").split("/").pop()}`
  : undefined;

// The questions people (and AI assistants) ask about Adib, answered in plain
// sentences. They render as the homepage FAQ, feed its FAQPage schema and
// appear in /llms.txt, so each answer is plain text that stands on its own;
// `link` shows only on the page.
const toolsByJob = SITE.abilities.map((a) => `${listOf(a.tools)} to ${a.id}`).join("; ");

export const FAQ: {q: string; a: string; link?: {label: string; href: string}}[] = [
  {
    q: `Who is ${SITE.name}?`,
    a: `I’m ${SITE.name}, an AI builder, content creator and affiliate marketer. I build apps and websites by directing AI agents, make video ads and longer videos with AI, and run ${SITE.velvet.name}, a Pinterest brand for beauty and home finds.`,
  },
  {
    q: "What does an AI builder do?",
    a: "I plan the product, then direct AI agents to write the code and make the assets, one decision at a time. I test every screen and every word, send back anything that isn’t right, and launch it on a real domain. The tools do the heavy lifting; the ideas, the taste and the final call are mine.",
    link: {label: "See the work", href: "/#work"},
  },
  {
    q: "Which AI tools do you use?",
    a: `Different tools for different jobs: ${toolsByJob}. The tools change every few months, so the skill is knowing which job to give to which one.`,
    link: {label: "What each tool is for", href: "/blog/ai-tools-i-use"},
  },
  {
    q: "How do you make a video ad without a camera?",
    a: "A business sends a few photos and says what it wants to promote. I write the script and shot list, make a still for every shot, turn the stills into clips with AI video, add a voiceover and music, check every frame, and export the ad for Reels, TikTok and YouTube.",
    link: {label: "The full process", href: "/blog/ai-video-ads-without-a-camera"},
  },
  {
    q: `What is ${SITE.velvet.name}?`,
    a: SITE.velvet.line,
    ...(SITE.socials.pinterest ? {link: {label: "Follow on Pinterest", href: SITE.socials.pinterest}} : {}),
  },
  {
    q: "Are your product picks sponsored?",
    a: "No. Nobody pays to be featured, and no brand reviews a post before it goes up. Some links are affiliate links: if you buy through one, the store may pay me a commission and you pay the same price. Every post with affiliate links says so before the first link.",
    link: {label: "Affiliate disclosure", href: "/disclosure"},
  },
  {
    q: "How can I work with you?",
    a: `Tell me about your app, ad or collaboration through the contact form, or email ${SITE.email}. I reply within a day.`,
  },
];

function listOf(items: readonly string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// Only profiles with a URL, for `sameAs` and the footer.
const profiles: {label: string; href: string}[] = [
  {label: "GitHub", href: SITE.socials.github},
  {label: "LinkedIn", href: SITE.socials.linkedin},
  {label: "X", href: SITE.socials.x},
  {label: "Pinterest", href: SITE.socials.pinterest},
  {label: "YouTube", href: SITE.socials.youtube},
  {label: "Facebook", href: SITE.socials.facebook},
];
export const ownedProfiles = profiles.filter((p) => p.href !== "");
