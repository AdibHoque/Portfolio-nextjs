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

The personal site of Adib Hoque, built with **Next.js 13 App Router** + TypeScript + Tailwind. It presents him as an **AI builder, content creator and affiliate marketer**: apps he ships by directing AI agents, video ads and Bangla documentaries, and a **journal** of affiliate posts that his Pinterest brand, Velvet & Vanity, links to. Do not reposition him as a "frontend developer"; the hand-coded apps are an archive.

The npm package name is `spaceportfolio` for legacy reasons.

## Design concept: every frame

- **Two rooms.** Velvet (`#2A0E1C`) is for watching: hero, films, footer, header. Blush paper (`#F4E9E6`) is for reading: build, journal, about, contact, every journal and legal page. Petal (`#EBC9CE`) is the Velvet & Vanity band and the affiliate note.
- **Work keeps its real shape.** Screenshots and videos are never cropped to a uniform card. In the hero, `FrameDeck` morphs one frame between a browser screenshot, a 9:16 reel and a 16:9 film inside a square matte. In Films, each row's items get `flex-grow` equal to their aspect ratio so they share a height.
- **One orchestrated motion.** Hero type `.rise`s, then the hero frame opens with `.shutter` (a clip-path "projector gate"). Nothing else animates on load. No scroll reveals, no hover lifts. All motion is off under `prefers-reduced-motion`.
- **No template tells:** no all-caps eyebrows, no middle-dot meta strings, no "→" on links, no monospace labels, no numbered markers unless the content is a sequence.

## Architecture

- **`app/layout.tsx`**: skip link, `Header`, `#main`, `Footer`, Person/WebSite JSON-LD, fonts.
- **`app/page.tsx`**: the homepage, `Hero → Build → Films → JournalTeaser (+ Velvet & Vanity band) → About → Contact`. Keep `Header.tsx`'s links in sync with the section ids `#build`, `#films`, `#journal`, `#about`, `#contact`.
- **`components/main/`**: homepage sections. `FrameDeck`, `VideoTile`, `Header` and `ContactUs` are client components; everything else is a server component, keep it that way.
- **`components/journal/`**: `PostList`, `ProductCard`, `AffiliateNote`, `TopicNav`. `components/LegalPage.tsx` frames `/disclosure` and `/privacy`.
- **Journal routes**: `app/journal` (index), `app/journal/[slug]` (post + per-post OG image), `app/journal/topic/[topic]`, `app/journal/rss.xml`. All statically generated.

### Content layer

- **`constants/site.ts`**: identity, profiles (`socials`; an empty string hides a profile everywhere), SEO keywords, the Amazon store ID and disclosure sentence, and all homepage copy. Copy edits belong here.
- **`constants/projects.json`**: `ai_built` (with screenshots, `builtWith` naming the AI tools) and `hand_coded` (the archive, text only). `constants/projects.ts` exports `built`, `featured` (`built[0]`) and `archive`.
- **Each built project requires `imageWidth`/`imageHeight`** (the screenshot's real pixel size) so `next/image` reserves the right box. Read them off the image header when adding one.
- **`constants/films.ts`**: the ads (posters in `public/work/ads`, videos streamed from `media.cognitionireland.com` only on click) and the hero `frames`.
- **`content/journal/*.md`**: one post per file; the file name is the slug. Frontmatter: `title`, `description`, `date` (YYYY-MM-DD), `topic` (one of the ids in `lib/journal.ts`), `affiliate` (true if any link earns a commission), optional `updated` and `products`. A line that is exactly `[[product:<id>]]` renders that product's card.
- **`lib/journal.ts`** reads and renders posts (gray-matter + marked), curls quotes, and tags Amazon store links. **`lib/affiliate.ts`** builds Amazon links. **`lib/og.tsx`** renders social cards with Archivo and Literata fetched from Google Fonts at build time.

## Affiliate rules (Amazon Associates)

- The exact sentence `SITE.amazonDisclosure` must stay in the footer and in every affiliate post's `AffiliateNote`, shown before the first link.
- Product links are full `amazon.com/dp/<ASIN>?tag=<store ID>` links, never shorteners or cloaked redirects, with `rel="sponsored nofollow noopener"`. Use `asin` in frontmatter; `lib/affiliate.ts` adds the tag.
- No Amazon product images (cards are text only) and no prices (they go stale).
- `isAmazon` matches store hosts only, so citations of Amazon's help pages are not tagged.
- Posts must say honestly whether a product was used or only researched.

## Design system

- **Tokens** are CSS variables in `app/globals.css` `:root`, mapped in `tailwind.config.ts`: `velvet`, `velvet-raised`, `blush`, `petal`, `ink`, `muted`, `muted-dark`, `rose`, `wine`, `line`, `line-strong`, `line-dark`. They are plain `var()` colors, so Tailwind opacity modifiers (`bg-velvet/80`) do not work; use an arbitrary `rgba()` value instead.
- **Contrast:** use `muted` and `wine` on blush, `muted-dark` and `rose` on velvet. Avoid small `muted` text on petal (4.49:1).
- **Component classes** in `globals.css`: `.shell` (page container), `.on-velvet`/`.on-blush`, `.display` (Archivo at width 125, the name and page titles), `.title` (width 112, section and post titles), `.link`, `.btn-rose`/`.btn-wine`/`.btn-ghost`/`.btn-ghost-dark`, `.field`, `.rise`, `.shutter`, and `.prose-journal` for long-form text.
- **Type: two families, two jobs.** Archivo (variable, `wdth` axis) for display and interface; Literata (with italic) for reading text, the hero lede, and the Velvet & Vanity wordmark. Both come with fallback metrics on Next 13.5. Do **not** switch to Bricolage Grotesque, Newsreader, Instrument Serif/Sans, Schibsted Grotesk or other faces missing from `next/dist/server/capsize-font-metrics.json`: they build but ship no fallback metrics, so text shifts on load.

## Conventions & gotchas

- **Path alias:** `@/*` maps to the repo root.
- **One navigation:** `Header.tsx` is sticky, collapses to a text toggle below `sm`, closes on Escape, and returns focus to the toggle **in an effect, not inside the keydown handler**: focusing in the same tick as `setOpen` races the `hidden` attribute and focus lands on `<body>`. Its links are absolute (`/#build`) so they work from the journal.
- **`ProjectShot`** (in `Build.tsx`) has `min-w-0`; it is load-bearing, because a grid item defaults to `min-width: auto` and would widen the page to the image's intrinsic width.
- **EmailJS** powers the contact form with the service/template/public keys inlined. Keep the keys and the submit logic intact. The form has four states (`idle`/`sending`/`sent`/`error`) shown inline with `aria-live`; the failure state must stay visible and must offer the email address.
- **Copy honesty:** no location, no availability status, no invented dates or results. Channel URLs (`socials.youtube`, `socials.facebook`) render only once filled in. Don't add private details (phone number, family or banking information).
- **Footer links:** profiles, email, journal, RSS, disclosure, privacy. The resume is not linked: `public/resume.pdf` still describes a junior frontend role and includes a phone number.
- **`public/`** holds `ProjectImages/`, `work/ads/` and `resume.pdf`.
- **`out/`** is a stale static export from an older build; it is gitignored and not produced by `next build`.
