# adibhoque.me

The site of Adib Hoque: AI builder, content creator and affiliate marketer. It shows the apps he builds by directing AI agents, his video ads and content, and a blog (at `/blog`) of gift guides, product picks and AI tool notes that his Pinterest brand, Velvet & Vanity, links to.

Built with Next.js 13 (App Router), TypeScript, Tailwind CSS and GSAP, with a small WebGL shader for the hero.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

| To change | Edit |
| --- | --- |
| Name, profiles, homepage copy, FAQ, Amazon store ID | `constants/site.ts` |
| Projects | `constants/projects.json` (add `imageWidth`/`imageHeight` for each screenshot) |
| Video ads | `constants/films.ts` |
| Blog posts | `content/blog/*.md` (pin images in `public/blog/<slug>/`) |
| Colors and type | `app/globals.css`, `tailwind.config.ts` |
| Logo | `components/Logo.tsx` (the icon files in `app/` and `public/icons/` are drawn from it) |
| Scroll animation | data attributes read by `components/fx/Motion.tsx` |
| Page titles, share cards, canonical links | `lib/meta.ts` (`pageMetadata()` on each page) |
| Structured data, `/llms.txt` | `lib/schema.ts`, `lib/llms.ts` (both built from the data above) |

## Writing a blog post

Create `content/blog/<slug>.md`:

```markdown
---
title: "Six small decor gifts that make a room feel warmer"
description: "One or two sentences for search results and the post list."
date: 2026-12-17
topic: home          # beauty, home, ai-tools, making-films or affiliate-notes
affiliate: true      # true if any link earns a commission
products:
  - id: candle-warmer
    name: "Candle Warmer Lamp"
    brand: "Brand"
    asin: "B0XXXXXXXX"  # or url: the exact full amazon.com affiliate link from the pin
    merchant: "Amazon"
    note: "One line on what it is and who it suits."
    pin:                # optional: our own Velvet & Vanity pin for it
      image: "/blog/<slug>/candle-warmer-pin.jpg"
      width: 1024       # the image's real pixel size
      height: 1536
      alt: "What the pin shows."
      url: "https://www.pinterest.com/pin/<id>/"
faq:                    # optional: shown as Quick answers, sent as FAQPage data
  - q: "A question people search for?"
    a: "A plain, self-contained answer."
---

Write the post in Markdown. Put a product card on its own line:

[[product:candle-warmer]]
```

Affiliate posts get the disclosure note automatically. Amazon links get the store ID and `rel="sponsored"` automatically. Don't add Amazon product photos or prices; a pin image must be our own pin graphic.

Old `/journal/...` links redirect to `/blog/...` (see `next.config.js`).

## Before publishing

- Check each product's ASIN still points to the listing the post describes.
