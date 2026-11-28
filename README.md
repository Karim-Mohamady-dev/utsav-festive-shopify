# Utsav — Dressed for Diwali (Festive Indian Wear)

An original rebuild of the SmartDuke Technologies Facebook reel 10,
"A Shopify Theme (festive)" — Utsav for Shopify
(studio.smartduke.com/templates/utsav-shopify), as watched frame-by-frame.
The reel shows "Dressed for Diwali": a festive Indian wear store with
marigold garlands and matching family outfits (twinning).

This is an **original rebuild**: all code, copy and SVG artwork were written
from scratch from what the reel frames show. No seller source code, photos or
assets were copied. All visuals are CSS/SVG only — no external photos.

## What it is

A bilingual (English / Arabic, full RTL) demo storefront for festive Indian
wear, in a deep maroon + gold + marigold orange palette with an elegant serif
display font and marigold garlands drawn in SVG across the hero and section
dividers.

## Features

- **Header** — UTSAV brand, nav (Shop, Twinning, Collection, Our story),
  EN/AR language toggle, bag button with live count.
- **Hero** — "Dressed for Diwali" with marigold garlands, an SVG festive
  outfit visual (lehenga, kurta, little lehenga) and flickering diya lamps.
- **Twinning (signature feature)** — three family sets: The Sharma Family
  (maroon + gold), The Patel Family (emerald + gold) and The Iyer Family
  (royal blue + gold). Each set shows Mom (lehenga/anarkali), Dad (kurta /
  Nehru jacket) and Kid outfits in one colour theme, with individual prices
  and a combined bundle price with a saving (Sharma $277 → $249, Patel
  $252 → $229, Iyer $298 → $269). "Add the family set" adds all three to the
  bag at once at the bundle price; switching families re-themes the panel.
- **Shop** — 6 products with invented demo prices: Embroidered Lehenga $129,
  Silk Kurta $89, Kids' Festive Set $59, Anarkali $119, Nehru Jacket $79,
  Little Lehenga $54. Each has an SVG garment visual, size selector
  (XS–XL for adults, 2-3Y to 8-9Y for kids), quantity stepper and add-to-bag,
  plus category filters (Women / Men / Kids).
- **The Diwali edit** — three collection cards (Diyas & Gold, For Him,
  Little Lights) that filter the shop to the matching category.
- **Story** — short section about dressing together for Diwali.
- **Bag drawer** — quantities, remove, subtotal, validated demo checkout
  (name + email validation) returning a demo order number (e.g. UTSAV-123456).
  No payment is taken.
- **Footer** — newsletter signup with email validation, plus the demo note.
- **Persistence** — bag and language preference persist in localStorage.

## Tech

React + TypeScript + Vite + Tailwind CSS v4, Phosphor icons
(`@phosphor-icons/react`). Bilingual via `src/i18n.ts` (`useDict` /
`detectLang`) and `locales/en/common.json` + `locales/ar/common.json`
(111 keys each, exact parity).

## Run

```bash
npm run build    # tsc + vite build; must succeed
npm run preview  # serve the production build locally
```

## Demo note

Demo store — original rebuild from the reel frames. All products and prices
are examples.
