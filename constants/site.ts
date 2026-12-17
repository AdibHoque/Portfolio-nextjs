// Central site data: identity, profiles, SEO, and every piece of homepage
// copy. Copy edits belong here, not in components. Every SEO surface (layout
// metadata, JSON-LD, sitemap, manifest, OG image, RSS) reads from this file.

export const SITE = {
  name: "Adib Hoque",
  // Absolute origin, no trailing slash. Used as metadataBase and in every
  // absolute URL (canonical, sitemap, JSON-LD @id, RSS).
  url: "https://adibhoque.me",
  title: "Adib Hoque: AI Builder, Content Creator & Affiliate Marketer",
  jobTitle: "AI builder, content creator and affiliate marketer",
  description:
    "Adib Hoque builds apps by directing AI, makes AI video ads and Bangla documentaries, and writes a journal of beauty, home and AI tool picks.",
  // Terse line for social cards and the footer.
  tagline: "AI builder, content creator and affiliate marketer.",
  email: "adibhoque04@gmail.com",
  locale: "en_US",

  // Amazon Associates store ID, appended to every Amazon product link in the
  // journal (see lib/affiliate.ts). It is public by nature: it appears in
  // every affiliate link.
  amazonTag: "adibhoque04-20",
  // Amazon's Operating Agreement requires this exact sentence.
  amazonDisclosure: "As an Amazon Associate I earn from qualifying purchases.",

  // Real, owned profiles only. They feed the footer and JSON-LD `sameAs`.
  // Leave a value empty to hide it everywhere.
  socials: {
    github: "https://github.com/AdibHoque",
    linkedin: "https://www.linkedin.com/in/adibhoque",
    x: "https://x.com/AdibHoque",
    pinterest: "https://www.pinterest.com/Velvet_and_Vanity/",
    // TODO: paste the documentary channel URLs. Links render only when set.
    youtube: "",
    facebook: "",
  },

  knowsAbout: [
    "AI-assisted software development",
    "Claude Code",
    "Lovable",
    "AI video production",
    "Video advertising",
    "Documentary filmmaking",
    "Affiliate marketing",
    "Pinterest marketing",
    "Content creation",
    "Next.js",
    "React",
  ],

  // ── Homepage copy ─────────────────────────────────────────────────────
  hero: {
    lede: "I build apps by directing AI agents, make video ads and Bangla documentaries with AI, and write a journal of beauty, home and AI tool picks.",
    primary: {label: "See the work", href: "/#build"},
    secondary: {label: "Read the journal", href: "/journal"},
  },

  // The three practices, in the order the page shows them.
  practices: [
    {
      verb: "Build",
      line: "Apps and websites I ship by directing Claude Code, Lovable, v0 and Codex.",
      href: "/#build",
    },
    {
      verb: "Film",
      line: "Video ads for Cognition Ireland and Bangla documentaries for my channel.",
      href: "/#films",
    },
    {
      verb: "Recommend",
      line: "Velvet & Vanity on Pinterest, and the journal its pins link to.",
      href: "/#journal",
    },
  ],

  build: {
    title: "Built by directing AI",
    intro:
      "I wrote code by hand for years, from Discord bots in 2019 to full-stack stores. Now the agents write it. I decide what to build, write the brief, review every screen they make, and ship.",
    archiveTitle: "Before the agents",
    archiveIntro:
      "Apps I wrote line by line with React, Node and MongoDB. They’re why I know what to ask an agent for, and what to throw back.",
  },

  films: {
    title: "Films and ads",
    intro:
      "I make video ads for Cognition Ireland, a Dublin studio for local businesses. There’s no shoot: I start from the photos a business already has, then write the script, generate the footage, voice it and cut it for where it will run.",
    docsTitle: "Bangla documentaries",
    docs: "On my channel I tell true-crime and recent-history stories from Bangladesh in Bangla. I research each one from news archives, narrate it with an ElevenLabs voice, and animate it in code with maps, documents and archive footage.",
    // Subjects of films made so far. Add one when it's published.
    docsSubjects: [
      "The July 2024 uprising in Bangladesh, as an animated explainer",
      "The 2016 Holey Artisan Bakery attack in Dhaka",
    ],
  },

  journal: {
    title: "From the journal",
    intro:
      "Beauty and home picks for Velvet & Vanity readers, and notes on the AI tools I build and film with. Affiliate links are always marked.",
  },

  velvet: {
    name: "Velvet & Vanity",
    line: "My Pinterest brand for beauty and home: vanity favorites, cozy gift ideas and shelf styling. Its pins link here, to journal posts that say plainly which links earn me a commission.",
  },

  about: {
    title: "About",
    note: [
      "I’m Adib. I started making things on the internet with Discord bots in 2019, taught myself React and Node, and spent years building full-stack apps one line at a time.",
      "Then the tools changed, and so did my job. I now spend my time on the parts AI can’t decide for me: what to make, how it should feel, and whether it’s true. Agents write the code, generate the frames and voice the script. I direct, review and cut.",
      "The journal works the same way. I say when a link earns me a commission, I don’t put prices on pins that could change tomorrow, and I name my sources.",
    ],
    toolkit: [
      {label: "Build", items: ["Claude Code", "Lovable", "v0", "Codex"]},
      {label: "Film", items: ["Higgsfield", "Seedance", "GPT Image", "ElevenLabs", "ffmpeg"]},
      {label: "Publish", items: ["Pinterest", "InsightPins", "Buffer"]},
      {label: "Learned by hand", items: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"]},
    ],
  },

  contact: {
    title: "Say hello",
    line: "Want an app, an ad, or a collaboration? Send a note and I’ll reply within a day.",
  },
} as const;

// Name first: ranking for "Adib Hoque" is still the goal, now alongside the
// new practices.
export const SITE_KEYWORDS: string[] = [
  "Adib Hoque",
  "Adib Hoque AI",
  "Adib Hoque content creator",
  "Adib Hoque affiliate marketer",
  "Adib Hoque journal",
  "AI builder",
  "AI video ads",
  "Bangla documentary",
  "Velvet & Vanity",
  "beauty gift ideas",
  "cozy home decor gifts",
  "Amazon affiliate Pinterest",
];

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
