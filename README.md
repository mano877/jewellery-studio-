# The Jewellery Studio: Reusable Luxury Jewellery Storefront (Demo)

A polished, mobile-friendly storefront for a fine-jewellery business, branded neutrally as **The Jewellery Studio** so it can be shown to, and rebranded for, different jewellery businesses.

> **This is a demo.** The products, collections, testimonials and contact details are illustrative. No orders are taken and there is no payment processing. The cart ends in a WhatsApp enquiry instead of a checkout. The contact and newsletter forms are front-end only and send nothing.

## Features

- **Homepage**: split-screen hero, a scrolling strip of brand promises, featured collections in an uneven editorial grid, best sellers, an atelier story with stats, service promises, testimonials, and a bespoke-appointment banner.
- **Shop and collection pages**: filter by category and price band, sort, and the filters are kept in the URL (e.g. `/shop?category=rings&sort=price-asc`).
- **Product pages**: swipe gallery on phones and tablets, thumbnail gallery on desktop. You can pick a metal and a ring size (a size is required for rings) and a quantity. Details sit in expandable sections, related pieces are shown, and a WhatsApp enquiry button pre-fills the message with the chosen options.
- **Cart**: a slide-out drawer plus a full `/cart` page. Quantities are limited to 1–10, and the cart is saved in `localStorage` and checked when read back. It ends in a pre-filled WhatsApp enquiry listing every item.
- **About and Contact pages**: brand story, how pieces are made, and values. The contact form checks its fields and reports errors accessibly.
- **WhatsApp**: a floating button on every page, plus enquiry buttons on product and cart pages.
- **Motion**: sections fade in on scroll, images zoom on hover, pages fade on navigation, and the drawer and menu slide in. All motion turns off when the visitor's system asks for reduced motion.
- **Accessibility**: skip link, labelled dialogs that close with Esc, inert hidden panels, focus outlines, `aria-pressed` and `aria-expanded` states, and text colours that meet WCAG AA contrast.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · lucide-react · Vitest + Testing Library. Fonts (Cormorant Garamond and Jost) are stored in the project via `@fontsource`, so the site makes no third-party font requests.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit + component tests
npm run build      # type-check and production build to dist/
```

## Project structure

```
src/
  config/site.ts        Brand name, placeholder contact details, WhatsApp number, currency
  data/                 Typed catalogue: collections, products and helpers
  context/              Cart reducer (pure, tested) and CartProvider with localStorage
  components/           Reusable UI: Header, Footer, CartDrawer, ProductCard/Grid,
                        ProductGallery, ProductBrowser (filters), Accordion, Reveal, ui.tsx
  hooks/                useReveal (scroll animation), useOverlay (scroll lock + Esc), usePageTitle
  lib/                  Price formatting and WhatsApp message builders
  pages/                Home, Shop/Collections, Product, Cart, About, Contact, 404
  test/                 Vitest suites
```

## Customising

- **Brand and contact details**: `src/config/site.ts` holds the business name, tagline, founding year, address, hours, email, phone and currency. Changing `name` there updates the logo, page titles, footer, About page and accessibility labels. Also update `<title>` and the meta description in `index.html`. The WhatsApp number `15550100000` is a **placeholder**.
- **Colours and fonts**: tokens in the `@theme` block of `src/index.css` (`ivory`, `ink`, `champagne`, `gold-deep`, …).
- **Products**: add entries to `src/data/catalog.ts` and put images in `public/images/products/` (4:5 ratio, about 1000×1250).

## Image credits

All photography is from [Unsplash](https://unsplash.com) and used under the [Unsplash License](https://unsplash.com/license). Images were cropped and converted to WebP. The photographers and any items shown have no connection to this demo. Source photo IDs (`https://unsplash.com/photos/<id>`, or `images.unsplash.com/photo-<id>`):

| File | Unsplash photo |
| --- | --- |
| products/aurora-pave-stack | 1543294001-f7cd5d7fb516 |
| products/rosalind-sapphire-ring | 1603561591411-07134e71a2a9 |
| products/etoile-halo-ring | 1605100804763-247f67b3557e |
| products/eterna-wedding-bands | 1622398925373-3f91b1e275f5 |
| products/petite-trio-rings | 1631982690223-8aa4be0a2497 |
| products/fleur-cocktail-ring | 1602751584552-8ba73aad10e1 |
| products/coeur-pendant | 1588444837495-c6cfeb53f32d |
| products/solene-cushion-pendant | 1589128777073-263566ae5e4d |
| products/lumiere-halo-pendant | 1598560917505-59a3ad559071 |
| products/luna-crescent-layers | 1599643478518-a784e5dc4c8f |
| products/perle-strand | 1515562141207-7a88fb7ce338 |
| products/linea-bar-pendant | 1569397288884-4d43d6738fbd |
| products/maharani-collar-set | 1601121141461-9d6647bca1ed |
| products/oceane-sapphire-drops | 1535632066927-ab7c9ab60908 |
| products/noeud-huggies | 1617038220319-276d3cfab638 |
| products/torsade-hoops | 1617038260897-41a1f14a8ca0 |
| products/riviere-tennis-bracelet | 1573408301185-9146fe634ad0 |
| products/chaine-gold-bracelet | 1602173574767-37ac01994b2a |
| products/aurore-rose-bracelet | 1611591437281-460bfbe1220a |
| editorial/hero | 1611085583191-a3b181a88401 |
| editorial/hands | 1596944924616-7b38e7cfac36 |
| editorial/ear | 1600721391776-b5cd0e0048f9 |
| editorial/layered | 1610694955371-d4a3e0ce4b52 |
| editorial/portrait | 1620656798579-1984d9e87df7 |
| editorial/gemstones | 1608042314453-ae338d80c427 |
| editorial/pendants | 1506630448388-4e683c67ddb0 |

## Deploying

`vercel.json` includes the SPA rewrite so deep links such as `/product/etoile-halo-ring` work after deployment.
