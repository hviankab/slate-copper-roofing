# Slate & Copper Roofing — EmDash sample template

A roofing contractor site built on [EmDash](https://emdashcms.com) (Astro + Cloudflare Workers, D1 and R2).
Made as a sample for comparing EmDash with Page CMS.

## What's in it

**Pages** (editable in the admin, built from blocks): Home, Services, About, Contact, Warranty.

**Blocks** (`src/components/blocks/`, all in the "Roofing site" category in the editor):

| Block | Use |
| --- | --- |
| Hero | Full-width photo, headline, buttons, trust badges, phone card. "Compact" for inner pages |
| Stats strip | Big numbers, light or dark |
| Services | Numbered service cards with icon and link |
| Text and photo | Headline, paragraph, checklist and a photo with a note |
| Process steps | Numbered "how a job works" steps |
| Recent projects | Pulls the newest entries from the Projects collection (optional service filter) |
| Reviews | Star ratings plus an overall score |
| Service areas | List of towns with a photo or map |
| FAQ | Accordion |
| Call to action | Copper banner with phone number |
| Quote request form | Lead form; posts to Formspree/Web3Forms/Basin or falls back to email |
| Text | Rich text for warranty and policy pages |

**Collections**

- `pages`: block-based pages at `/{slug}`
- `projects`: portfolio at `/projects` and `/projects/{slug}`, with a service filter
- `business`: one entry (`main`) holding the phone, email, address, hours, license line and footer service areas. The header, footer, hero card, CTA and quote form all read from it, so the phone number is changed in one place.

**Menus**: `primary` (header; an item with CSS class `button` becomes the orange header button), `footer_services`, `footer_company`.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:4321/_emdash/admin, complete the setup wizard (site title, your email, a passkey), and the sample content in `seed/seed.json` is loaded automatically.

## Deploy to Cloudflare

```bash
npx wrangler login
npm run deploy
```

`wrangler.jsonc` has no database or bucket IDs, so Wrangler should create the D1 database and R2 bucket on the first deploy. You can also create them in the Cloudflare dashboard and paste the IDs in. Then open `https://<your-worker>/_emdash/admin` and run the setup wizard.

To deploy from GitHub instead, push this folder to a repo and connect it under Workers & Pages → Create → Import a repository. Use `npm run build` as the build command and `npx wrangler deploy` as the deploy command.

## Rebranding for another client

- Colors and fonts: override tokens in `src/styles/theme.css` (all tokens are listed in `src/styles/tokens.css`). Fonts are loaded in `astro.config.mjs`.
- Business details: Admin → Content → Business info.
- Logo: Admin → Settings (replaces the house mark and wordmark).
- New icons: add Phosphor icon names to the `astro-iconset` list in `astro.config.mjs`.

## Changing the schema

Block and collection definitions live in `seed/seed.json`, which seeds a new site. On a site that is already set up, add fields in Admin → Content Types (or with `npx emdash schema`). `emdash-env.d.ts` regenerates on `npm run dev`.

## Photos

Sample photos are from Unsplash (free license). Replace them with the client's own job photos before launch.
