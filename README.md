# adibhoque.me

The site of Adib Hoque: AI builder, content creator and affiliate marketer. It shows the apps he ships by directing AI agents, his video ads and Bangla documentaries, and a journal of beauty, home and AI tool posts that his Pinterest brand, Velvet & Vanity, links to.

Built with Next.js 13 (App Router), TypeScript and Tailwind CSS.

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
| Name, profiles, homepage copy, Amazon store ID | `constants/site.ts` |
| Projects | `constants/projects.json` (add `imageWidth`/`imageHeight` for each screenshot) |
| Video ads and the hero frames | `constants/films.ts` |
| Journal posts | `content/journal/*.md` |
| Colors and type | `app/globals.css`, `tailwind.config.ts` |

## Writing a journal post

Create `content/journal/<slug>.md`:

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
    asin: "B0XXXXXXXX"
    merchant: "Amazon"
    note: "One line on what it is and who it suits."
---

Write the post in Markdown. Put a product card on its own line:

[[product:candle-warmer]]
```

Affiliate posts get the disclosure note automatically. Amazon links get the store ID and `rel="sponsored"` automatically. Don't add Amazon product photos or prices.

## Before publishing

- Fill in `socials.youtube` and `socials.facebook` in `constants/site.ts` to show the documentary channel links.
- Check each product's ASIN still points to the listing the post describes.
