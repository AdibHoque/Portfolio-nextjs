# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # next lint (eslint-config-next / core-web-vitals)
```

There is no test setup in this project.

## What this is

The personal site of Adib Hoque, built with **Next.js 13 App Router** + TypeScript + Tailwind + GSAP. It presents him as an **AI builder, content creator and affiliate marketer**: apps he builds by directing AI agents, video ads and content, and a **blog** (at `/blog`) of affiliate posts that his Pinterest brand, Velvet & Vanity, links to. Do not reposition him as a "frontend developer"; the hand-coded apps are an archive.

**Keep the copy broad and widely understandable.** Describe what he does and for whom ("video ads", "longer story-driven videos"), not niche labels such as a language, a genre or specific subjects. The owner asked for this explicitly.

The npm package name is `spaceportfolio` for legacy reasons.

## Design concept: holo noir

The owner asked for a fancy, deliberately rich site that amazes on first look, so this design spends motion freely. Keep it that way, and keep the quality floor: reduced motion respected, keyboard focus visible, no horizontal overflow at 390px.

- **Blue-black night lit by an aurora foil.** Surfaces are `void`/`night`/`night-2`; accents are the five foil stops (`iris` periwinkle, `sky` blue, `cyan`, `mint`, `lime`), usually together as the `--foil` gradient. The owner asked for a palette that is not pink-dominant: keep pink and magenta out. Film grain sits over everything (`body::after`).
- **The hero is a live scene.** `HoloCanvas` is a WebGL domain-warp shader (paused off screen, a still frame for reduced motion). The name's letters bend their width axis toward the pointer; the roles scramble in turn; real work floats in depth and scatters on scroll.
- **Work keeps its real shape.** Screenshots and posters are never cropped to a uniform card.
- **Scroll stories:** `ProcessStory` (sticky; the brief types out, the browser goes wireframe, site, live) and `Work` (sticky sideways gallery, height set from the track). Both fall back to a plain column for reduced motion and on phones.
- **No template tells:** no all-caps eyebrows, no middle-dot meta strings, no "→" on links, no monospace labels, no numbered markers unless the content is a sequence (the process steps are).

## Architecture

- **`app/layout.tsx`**: an inline boot script (sets `motion` on `<html>` when motion is allowed, `intro` on the first homepage visit of a session, and removes both after 4s if `motion-ready` never arrives), `Intro`, skip link, `Header`, `#main`, `Footer`, `Cursor`, `Motion`, the site-wide JSON-LD (`siteGraph()`), fonts. It sets no canonical: that would leak to the 404.
- **`app/page.tsx`**: `Hero → Marquee → Abilities → ProcessStory → Work → Showreel → Toolkit → Picks → About → Faq → Contact`, plus the homepage JSON-LD (ProfilePage, the built work as an ItemList, FAQPage). Keep `Header.tsx`'s links in sync with the section ids `#work`, `#films`, `#picks`, `#about`, `#contact`.
- **`components/fx/`**: `Intro` (once-per-session curtain, fires `intro:done`), `Motion` (the scroll engine, below), `Cursor` (mouse only; `data-cursor="Play"` on an element shows a label), `HoloCanvas`, `Holo` (tilt + foil sheen card), `Magnetic`, `ToolSphere`.
- **`components/main/`**: homepage sections. `Hero`, `Header`, `ProcessStory`, `Work`, `Showreel` (native `<dialog>` lightbox) and `ContactUs` are client components; the rest are server components, keep them that way.
- **`components/Logo.tsx`**: the site mark, an A and H joined by one crossbar, in `void` on a foil tile. `LOGO_PATH` (a 64-unit grid) is the single drawing: the header and the social cards render it directly, and the static icons (`app/icon.svg`, `app/favicon.ico` with 48/32/16 px frames, `app/apple-icon.png`, `public/icons/*.png` for the manifest) are drawn from it. If the mark changes, redraw those files from `LOGO_PATH` too. Icons come from these files, not from `metadata.icons`.
- **`components/blog/`**: `PostCard`, `PostList`, `ProductCard`, `AffiliateNote`, `TopicNav`. `components/LegalPage.tsx` frames `/disclosure` and `/privacy`; `components/PageHalo.tsx` is the foil light at the top of every inner page.
- **Blog routes**: `app/blog` (index + OG image), `app/blog/[slug]` (post + OG image), `app/blog/topic/[topic]` (topic + OG image), `app/blog/rss.xml`. All statically generated. The blog used to live at `/journal`; `next.config.js` redirects `/journal/*` to `/blog/*` permanently, so old links and pins keep working. Keep those redirects. Some internal names still say journal (`SITE.journal`, `.prose-journal`).

### Motion engine

`components/fx/Motion.tsx` reads data attributes, so sections can stay server components: `data-split` (heading words rise from masked lines), `data-reveal` (+ `data-delay`), `data-parallax="n"`, `data-scrub-words`, `data-skew` (marquee leans with scroll speed). It skips `data-split`/`data-reveal` inside `[data-own-motion]` (sections with their own GSAP timelines). Elements to be animated are hidden by CSS only under `.motion`, so they show when scripts don't run. Use the Tailwind variant `moving:` (= `.motion &`) for layouts that exist only while motion runs, such as the sticky scroll scenes.

### Content layer

- **`constants/site.ts`**: identity, profiles (`socials`; an empty string hides a profile everywhere), SEO keywords, the Amazon store ID and disclosure sentence, all homepage copy (`hero`, `abilities`, `process`, `work`, `films`, `toolkit`, `picks`, `velvet`, `about`, `contact`), and `FAQ`. Copy edits belong here.
- **`constants/projects.json`**: `ai_built` (with screenshots, a plain-language `kind`, `builtWith` naming the AI tools) and `hand_coded` (the archive, text only). `constants/projects.ts` exports `built`, `featured` (`built[0]`, the subject of `ProcessStory`) and `archive`.
- **Each built project requires `imageWidth`/`imageHeight`** (the screenshot's real pixel size) so `next/image` reserves the right box. Read them off the image header when adding one.
- **`constants/films.ts`**: the ads (posters in `public/work/ads`, videos streamed from `media.cognitionireland.com` only when the lightbox opens).
- **`content/blog/*.md`**: one post per file; the file name is the slug. Frontmatter: `title`, `description`, `date` (YYYY-MM-DD), `topic` (one of the ids in `lib/blog.ts`), `affiliate` (true if any link earns a commission), optional `updated`, `products` and `faq`. A line that is exactly `[[product:<id>]]` renders that product's card.
- **A product can carry its Velvet & Vanity pin** (`pin`: `image`, `width`, `height`, `alt`, `url`). The card then shows the pin graphic at its real 2:3 shape, linked to the same affiliate link, plus a "Save the pin" link to Pinterest; the image also joins the post's BlogPosting `image`. Save pin graphics under `public/blog/<slug>/` as JPEG at their real size (read it off the file). Only our own pin creative goes there, never Amazon's product photos.
- **`faq`** (`q`, `a`, plain text) renders as "Quick answers" at the end of the post, becomes a FAQPage node linked to the post, and is included in `/llms-full.txt`. Answers must stay true to the post and the listings.
- **`lib/blog.ts`** reads and renders posts (gray-matter + marked), curls quotes, and tags Amazon store links. **`lib/affiliate.ts`** builds Amazon links. **`lib/og.tsx`** renders social cards with Anybody and Fraunces fetched from Google Fonts at build time.

## Search and AI assistants (SEO and GEO)

The site is built to be found by search engines and to be read, quoted and recommended by AI assistants. Everything below is generated from the same data as the pages, so it can't drift.

- **Per-page metadata goes through `pageMetadata()` in `lib/meta.ts`.** Next replaces a parent's `openGraph`, `twitter` and `alternates` objects whole, so a page that sets its own drops the layout's. The helper sets all three: canonical, RSS alternate, share title and URL, X handle (`X_HANDLE`, read from `socials.x`) and the site card. A route with its own `opengraph-image` file must pass `ownImage: true`: an image set in metadata replaces the generated one.
- **JSON-LD is one connected graph** (`lib/schema.ts`, rendered by `components/JsonLd.tsx`): Person, Brand (Velvet & Vanity) and WebSite on every page; ProfilePage, work ItemList and FAQPage on the homepage; Blog on the blog index; CollectionPage on topics; BlogPosting (plus FAQPage when a post has `faq`) on posts; BreadcrumbList on all blog pages. Nodes refer to each other by `@id` (`ids`); a reference must be defined on the same page or carry its own name. No VideoObject or Product nodes: they need upload dates, offers or ratings the site doesn't have.
- **The FAQ** (`FAQ` in `constants/site.ts`, `components/main/Faq.tsx`) answers the questions people ask about Adib in plain, self-contained sentences. The same text feeds the FAQPage schema and `/llms.txt`, so answers stay plain text; `link` shows only on the page. Keep every answer true to the rest of the site.
- **`/llms.txt` and `/llms-full.txt`** (`lib/llms.ts`, the llmstxt.org format): a Markdown map of who Adib is, his work, the blog, the FAQ and his profiles; the full file adds every post's text. Product cards become plain text there: shopping links and their disclosure stay on the post page.
- **`robots.ts`** allows everyone and also names the AI crawlers, on purpose. Don't block them.
- **Headings must read correctly as plain text.** Text-only readers (crawlers, AI scrapers) drop CSS, so split or stacked words need a real space between them (`{" "}`), as in the hero name and "Selected work".
- **Topics** in `lib/blog.ts` carry a search `title` and `description` beside the short `label` and `blurb` shown on the page.

## Affiliate rules (Amazon Associates)

- The exact sentence `SITE.amazonDisclosure` must stay in the footer and in every affiliate post's `AffiliateNote`, shown before the first link.
- Product links are full amazon.com links carrying the store ID, never shorteners (`amzn.to`, `link.amazon`) or cloaked redirects, with `rel="sponsored nofollow noopener"`. Use `asin` in frontmatter (`lib/affiliate.ts` builds `amazon.com/dp/<ASIN>?tag=<store ID>`), or, when the product has a pin, `url` set to the exact full affiliate link the pin points to: resolve the pin's short link to the amazon.com URL Amazon generated (with `tag`, `linkCode`, `linkId`, `th`) and paste it unchanged. A `url` is used as is.
- No Amazon product images (cards are text only) and no prices (they go stale).
- `isAmazon` matches store hosts only, so citations of Amazon's help pages are not tagged.
- Posts must say honestly whether a product was used or only researched.

## Design system

- **Tokens** are CSS variables in `app/globals.css` `:root`, mapped in `tailwind.config.ts`: `void`, `night`, `night-2`, `text`, `dim`, `faint`, `iris`, `sky`, `cyan`, `mint`, `lime`, `line`, `line-strong`, plus `--foil`. They are plain `var()` colors, so Tailwind opacity modifiers (`bg-night/80`) do not work; use an arbitrary `rgba()` value instead.
- **Contrast:** `text`, `dim` (9.6:1 on `void`) and `faint` (5.9:1 on `void`, 5.0:1 on `night-2`) all pass on every surface. Text on a foil fill is `void` (7.4:1 or more on every stop).
- **Component classes** in `globals.css`: `.shell` (page container), `.display` (Anybody, width from `--wdth`, uppercase: names and big section titles), `.title` (width 125, card and post titles), `.lead` (Fraunces italic), `.foil-text`, `.sheen-text`, `.outline-text`, `.foil-border`, `.glass`, `.holo`, `.btn-foil`/`.btn-glass`, `.chip`, `.link`, `.field`, `.label`, and `.prose-journal` for long-form text.
- **Display sizes are vw-based.** When a title must fit a column, check its longest word at 390px and 1440px; `data-split` masks lines, so a word wider than its box gets cut off.
- **Type: two families, two jobs.** Anybody (variable `wdth` 50–150 and `wght`; the hero animates both per letter, so `.display [data-l]` sets them on the letter itself) for display and interface; Fraunces (opsz, SOFT, italic) for reading text, leads and the Velvet & Vanity wordmark. Both come with fallback metrics on Next 13.5. Do **not** switch to Bricolage Grotesque, Newsreader, Instrument Serif/Sans, Schibsted Grotesk or other faces missing from `next/dist/server/capsize-font-metrics.json`: they build but ship no fallback metrics, so text shifts on load.

## Conventions & gotchas

- **Path alias:** `@/*` maps to the repo root.
- **One navigation:** `Header.tsx` is fixed, hides while scrolling down, collapses to a text toggle below `md`, closes on Escape, and returns focus to the toggle **in an effect, not inside the keydown handler**: focusing in the same tick as `setOpen` races the `hidden` attribute and focus lands on `<body>`. Keep the header untransformed at rest: a transform would trap the fixed mobile panel inside it. Its links are absolute (`/#work`) so they work from the blog.
- **Sticky scenes need unclipped ancestors.** Use `overflow-x-clip`, never `overflow-hidden`, on sections that hold or precede a sticky child. `Work` measures its travel to the last panel, not `scrollWidth`, because the outlined ghost titles overhang.
- **Inner pages start below the fixed header** (`pt-32` or more).
- **EmailJS** powers the contact form with the service/template/public keys inlined. Keep the keys and the submit logic intact. The form has four states (`idle`/`sending`/`sent`/`error`) shown inline with `aria-live`; the failure state must stay visible and must offer the email address.
- **Copy honesty:** no location, no availability status, no invented dates or results. Channel URLs (`socials.youtube`, `socials.facebook`) render only once filled in. Don't add private details (phone number, family or banking information).
- **Footer links:** profiles, email, blog, RSS, disclosure, privacy. The resume is not linked: `public/resume.pdf` still describes a junior frontend role and includes a phone number.
- **`public/`** holds `ProjectImages/`, `work/ads/`, `icons/` (manifest icons) and `resume.pdf`.
- **`out/`** is a stale static export from an older build; it is gitignored and not produced by `next build`.
