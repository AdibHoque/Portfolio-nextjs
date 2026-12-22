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

The personal site of Adib Hoque, built with **Next.js 13 App Router** + TypeScript + Tailwind and CSS Modules, with no animation library. It presents its owner as an **AI builder, content creator and affiliate marketer**: apps built by directing AI agents, video ads and content, and a **blog** (at `/blog`) of affiliate posts that the Pinterest brand, Velvet & Vanity, links to. Do not reposition the owner as a "frontend developer"; the hand-coded apps are an archive ("Before AI").

**Keep the copy broad and widely understandable.** Describe what is made and for whom ("video ads", "longer story-driven videos"), not niche labels such as a language, a genre or specific subjects. The owner asked for this explicitly.

The npm package name is `spaceportfolio` for legacy reasons.

## Design concept: cut paper under one lamp

The owner asked for a site that amazes on first look and is rich, not basic. A quiet editorial version was turned down, and a dark one full of glowing gradients was replaced. This design is bold, bright and looks made by hand. Keep it that way, and keep the quality floor: reduced motion respected, keyboard focus visible, AA contrast, no horizontal overflow from 320px up.

- **Everything is a thing made of paper.** The name is cut letters on a blue wall; projects are coloured folders that stack under a row of tabs; the process is one page as a brief, a drawing, a marked-up draft and a live site; the films wall has film perforations; the shop has an awning and a lit window; the three roles are three hats on a peg rail; posts are magazines on a shelf; products are swing tags; the contact form is a letter that goes into its envelope. A new section should start from "what object is this?", not from a card.
- **One light.** The lantern in the hero hangs on a cord, leans toward the pointer and can be pulled; every letter and print throws a shadow away from it. Pulling its tag switches the whole site between **day and night**. Both are designed, so check both after any change.
- **Rooms.** Each section is a room with its own paper colour, and sets the colours everything inside it reads (below). Neighbouring rooms differ.
- **Yellow is the shop**: the Velvet & Vanity section, the blog's front, product cards, "Keep reading". Elsewhere yellow is only the lamp's own marks (buttons at night, the current link, tags).
- **No pink-led palette.** The owner asked for that; pink appears only inside the pins' own pictures.
- **Motion answers the visitor** (hover, press, scroll position, the lamp) or happens once. No scroll hijacking, intro screens, custom cursors or fade-up on every block.
- **Work keeps its real shape.** Screenshots, posters and pins are never cropped to a uniform card.
- **No template tells:** no all-caps eyebrows, no middle-dot meta strings, no "→" on links, no monospace labels, no single accented word in a headline, no numbered markers unless the content is a sequence (the process steps are).

## Architecture

- **`app/layout.tsx`**: a boot script (applies a remembered night before first paint), the two fonts, skip link, `Header`, `#main`, `Footer`, and the site-wide JSON-LD (`siteGraph()`). It sets no canonical: that would leak to the 404.
- **`app/page.tsx`**: `Hero → Work → Process → Films → Shop → About → Contact`, plus the homepage JSON-LD (ProfilePage, the built work as an ItemList, FAQPage). Keep `Header.tsx`'s links in sync with the section ids `#work`, `#films`, `#picks`, `#about`, `#contact` (`#faq` sits inside About).
- **`components/main/`**: the homepage sections, each with a CSS Module beside it. Client components: `Header`, `Films` (native `<dialog>` player), `Contact`, `LastOneOut` (the footer's light switch), `hero/Lamp` and `work/FolderTabs`. The rest are server components; keep them that way.
- **`components/main/hero/`**: `scene.ts` places everything in design units for two arrangements (`wide`, `tall`) and computes the resting shadows on the server; `useLamp.ts` is the lamp's physics. It only moves transforms on layers that are already painted, and sleeps when the lamp is still or off screen. The `.dusk` layer is sized to just cover the hero at the lamp's furthest reach (`SWING` and `STRETCH` in `useLamp.ts`): if the reach grows, so must the layer. In the tall arrangement the words start just past the end of the q's shadow; text on a shadow fails contrast.
- **`components/main/work/`**: the folders are plain `position: sticky`. `FolderTabs` only measures them (`--tall`, `--last`), so a folder taller than the window comes to rest with its button in view, and brings a folder to rest when a link in it gets keyboard focus.
- **`components/blog/`**: `Cover` (a post as a magazine: its first pin, or its topic's paper, name and drawing from `public/covers/<topic>.svg`), `Rack` (covers on a shelf), `PinFan`, `ProductCard`, `Contents` (sticky "In this post"), `TopicNav`, `AffiliateNote`. `components/Awning.tsx` is shared by the shop, the blog front, topics and "Keep reading". `components/LegalPage.tsx` frames `/disclosure` and `/privacy`.
- **`components/Logo.tsx`**: the site mark, an A and H joined by one crossbar, on the lamp's yellow disc. `LOGO_PATH` (a 64-unit grid) is the single drawing: the header, the envelope's seal and the share cards render it directly, and the static icons (`app/icon.svg`, `app/favicon.ico` with 48/32/16 px frames, 48 first, `app/apple-icon.png`, `public/icons/*.png` for the manifest) are drawn from it. If the mark changes, redraw those files too. Icons come from these files, not from `metadata.icons`.
- **Blog routes**: `app/blog` (index), `app/blog/[slug]` (post), `app/blog/topic/[topic]` (topic), each with its share card in `opengraph-image/route.tsx`, and `app/blog/rss.xml`. The blog used to live at `/journal`; `next.config.js` redirects `/journal/*` to `/blog/*` permanently, so old links and pins keep working. Keep those redirects. Some internal names still say journal (`SITE.journal`).
- **Everything is static.** `npm run build` should list no `λ` route: pages and cards read files from the repo, which a server at request time doesn't have.

### Light

`lib/light.ts` holds the switch: `<html data-light="night">`, remembered in local storage under `light`, changed inside a View Transition that spreads from the button pressed. `useLight()` gives it to React. CSS overrides live under `:root[data-light="night"]`.

### Content layer

- **`constants/site.ts`**: identity, profiles (`socials`; an empty string hides a profile everywhere), SEO keywords, the Amazon store ID and disclosure sentence, all homepage copy (`hero`, `hats` and `abilities` for the three roles and their tools, `process`, `work`, `films`, `velvet`, `about`, `contact`), and `FAQ`. Copy edits belong here.
- **`constants/projects.json`**: `ai_built` (with screenshots, a one-word `short` name for phone tabs, a plain-language `kind`, the button's `action`, `builtWith` naming the AI tools) and `hand_coded` (the archive, text only). `constants/projects.ts` exports `built`, `featured` (`built[0]`, the subject of `Process`) and `archive`.
- **Each built project requires `imageWidth`/`imageHeight`** (the screenshot's real pixel size) so `next/image` reserves the right box. Read them off the image header when adding one.
- **`constants/films.ts`**: the ads (posters in `public/work/ads`, videos streamed from `media.cognitionireland.com` only when the player opens).
- **`content/blog/*.md`**: one post per file; the file name is the slug. Frontmatter: `title`, `description`, `date` (YYYY-MM-DD), `topic` (one of the ids in `lib/blog.ts`; each has a `paper` colour and a cover drawing), `affiliate` (true if any link earns a commission), optional `updated`, `products` and `faq`. A line that is exactly `[[product:<id>]]` renders that product's card.
- **A product can carry its Velvet & Vanity pin** (`pin`: `image`, `width`, `height`, `alt`, `url`). The card then shows the pin graphic at its real 2:3 shape, linked to the same affiliate link, plus a "Save the pin" link to Pinterest; the image also joins the post's BlogPosting `image`. Save pin graphics under `public/blog/<slug>/` as JPEG at their real size (read it off the file). Only our own pin creative goes there, never Amazon's product photos.
- **`faq`** (`q`, `a`, plain text) renders as "Quick answers" at the end of the post, becomes a FAQPage node linked to the post, and is included in `/llms-full.txt`. Answers must stay true to the post and the listings.
- **`lib/blog.ts`** reads and renders posts (gray-matter + marked), curls quotes, and tags Amazon store links. **`lib/affiliate.ts`** builds Amazon links. **`lib/og.tsx`** draws the blog's share cards from the same covers and pins, with the static fonts in `app/fonts`. **`constants/paper.ts`** has the paper colours as hex, for printed things (covers, cards) that keep their day colours at night.

## Search and AI assistants (SEO and GEO)

The site is built to be found by search engines and to be read, quoted and recommended by AI assistants. Everything below is generated from the same data as the pages, so it can't drift.

- **Per-page metadata goes through `pageMetadata()` in `lib/meta.ts`.** Next replaces a parent's `openGraph`, `twitter` and `alternates` objects whole, so a page that sets its own drops the layout's. The helper sets all three: canonical, RSS alternate, share title and URL, X handle (`X_HANDLE`, read from `socials.x`) and the site card. A page with its own `opengraph-image/route.tsx` passes `imageAlt`. That is a route, not an `opengraph-image.tsx` file, because on dynamic paths Next 13 renders the file kind at request time.
- **Share cards:** the homepage's is a photo of its real hero, `app/share-card.jpg` (1200×630, served by `app/opengraph-image.tsx`); take it again if the hero changes. When any card changes, raise `CARDS` in `lib/meta.ts` so apps fetch the new one.
- **JSON-LD is one connected graph** (`lib/schema.ts`, rendered by `components/JsonLd.tsx`): Person, Brand (Velvet & Vanity) and WebSite on every page; ProfilePage, work ItemList and FAQPage on the homepage; Blog on the blog index; CollectionPage on topics; BlogPosting (plus FAQPage when a post has `faq`) on posts; BreadcrumbList on all blog pages. Nodes refer to each other by `@id` (`ids`); a reference must be defined on the same page or carry its own name. No VideoObject or Product nodes: they need upload dates, offers or ratings the site doesn't have.
- **The FAQ** (`FAQ` in `constants/site.ts`, shown in `components/main/About.tsx`) answers the questions people ask about Adib in plain, self-contained sentences. The same text feeds the FAQPage schema and `/llms.txt`, so answers stay plain text; `link` shows only on the page. Keep every answer true to the rest of the site.
- **`/llms.txt` and `/llms-full.txt`** (`lib/llms.ts`, the llmstxt.org format): a Markdown map of who Adib is, the work, the blog, the FAQ and the profiles; the full file adds every post's text. Product cards become plain text there: shopping links and their disclosure stay on the post page.
- **`robots.ts`** allows everyone and also names the AI crawlers, on purpose. Don't block them.
- **Headings must read correctly as plain text.** Text-only readers (crawlers, AI scrapers) drop CSS, so split or stacked words need a real space between them (`{" "}`), as in the hero name.
- **Topics** in `lib/blog.ts` carry a search `title` and `description` beside the short `label` and `blurb` shown on the page.

## Affiliate rules (Amazon Associates)

- The exact sentence `SITE.amazonDisclosure` must stay in the footer and in every affiliate post's `AffiliateNote`, shown before the first link.
- Product links are full amazon.com links carrying the store ID, never shorteners (`amzn.to`, `link.amazon`) or cloaked redirects, with `rel="sponsored nofollow noopener"`. Use `asin` in frontmatter (`lib/affiliate.ts` builds `amazon.com/dp/<ASIN>?tag=<store ID>`), or, when the product has a pin, `url` set to the exact full affiliate link the pin points to: resolve the pin's short link to the amazon.com URL Amazon generated (with `tag`, `linkCode`, `linkId`, `th`) and paste it unchanged. A `url` is used as is.
- No Amazon product images (a card without a pin is a text-only swing tag) and no prices (they go stale).
- `isAmazon` matches store hosts only, so citations of Amazon's help pages are not tagged.
- Posts must say honestly whether a product was used or only researched.

## Design system

- **Rooms** (`app/globals.css`): add `room` plus one of `room-wall` (powder blue: hero, contact), `room-paper` (white), `room-dark` (films, footer), `room-shop` (yellow), `room-stock` (any stock colour: set `--paper` on the element) or `room-green`. A room sets `--bg`, `--bg-2`, `--ink`, `--soft`, `--rule`, `--btn`, `--on-btn`, `--btn-2`, `--mark` and `--shade` (an rgb triple: `rgb(var(--shade) / .4)`), for day and for night. Everything inside reads them, through Tailwind (`text-ink`, `text-soft`, `border-rule`, `bg-lamp`) or directly. Don't hard-code a colour that should follow the light. They are plain `var()` colours, so Tailwind opacity modifiers (`bg-ink/80`) do not work.
- **Paper stock:** `--sky`, `--butter`, `--lilac`, `--sage`, `--coral`, `--bottle`, `--white`; `--lamp` with `--lamp-ink` is the light itself and stays the same at night.
- **Contrast:** every text and room pair passes AA by day and by night (lowest 4.9:1). Measure again when a colour changes.
- **Classes:** `.shell` (page container), `.cut` with `.cut-xl`/`-lg`/`-md`/`-sm` (titles), `.lead`, `.link`, `.btn` with `.btn-paper`/`.btn-sm`, `.tag`, `.print` (a picture on paper), `.field`, `.prose-post` for long-form text.
- **Type: one family, two cuts.** Commissioner, self-hosted in `app/fonts`: at zero flare it is the text and interface face; with the flare axis full and heavy it is `.cut`, whose strokes widen like scissor cuts. Both woff2 files are trimmed to Latin with all European accents; text in another script falls back. `card-*.ttf` are the static versions for the share cards.
- **Cut edges** are uneven `clip-path` polygons a few pixels off square. A clipped element also clips its shadow, so the shadow goes on a wrapper as `filter: drop-shadow`.
- **Paper grain** is `public/paper.webp`, tiled at 180px by `.room`.
- **Drawings** (`public/covers`, `public/hats`) are hand-written SVGs in the stock colours, with layered soft shadows and no text.

## Conventions & gotchas

- **Path alias:** `@/*` maps to the repo root.
- **Navigation:** on desktop `Header.tsx` is fixed, hides while scrolling down and returns on the way up; in upright windows (phones, a tablet held upright) the same links are a row of tabs along the bottom, with no menu to open. The Tailwind variant `bar` (`tailwind.config.ts`) means "links in the header"; `app/globals.css` has the same query, so change both. `--header` is the space the header takes right now, `--tabs-h` the tabs' height (0 without them), and the project folders keep clear of both. Its links are absolute (`/#work`) so they work from the blog. A page that opens on yellow sets `data-yellow-top`, so the header's yellow marks turn pale there.
- **Sticky things need unclipped ancestors.** Use `overflow-x-clip`, never `overflow-hidden`, on sections that hold a sticky child or a full-width rail (shelves and the peg rail are 300vw wide).
- **Window height** is `var(--screen)`: `100svh`, or `100vh` where that is missing. A phone's browser shows much less than its screen, so test at 390×664 and 360×616 as well as 390×844, and tablets both ways up.
- **Inner pages start below the header** (`pt-24` on phones, `pt-32` from `sm`).
- **EmailJS** powers the contact form with the service/template/public keys inlined. Keep the keys and the submit logic intact. The form (`components/main/Contact.tsx`) has four states (`idle`/`sending`/`sent`/`error`) announced with `aria-live`; the failure state must stay visible and must offer the email address.
- **Copy honesty:** no location, no availability status, no invented dates or results. Channel URLs (`socials.youtube`, `socials.facebook`) render only once filled in. Don't add private details (phone number, family or banking information).
- **Footer links:** profiles, email, blog, RSS, disclosure, privacy. The resume is not linked: `public/resume.pdf` still describes a junior frontend role and includes a phone number.
- **`public/`** holds `ProjectImages/`, `work/ads/` (film posters), `blog/<slug>/` (our pins), `covers/`, `hats/`, `icons/` (manifest icons), `paper.webp` and `resume.pdf`.
- **`out/`** is a stale static export from an older build; it is gitignored and not produced by `next build`.
