# Pawth

A clean rebuild of the [FintechX Framer template](https://fintechx-wbs.framer.website/) layout — rebranded and rebuilt for **Pawth**, a pet care platform.

Built with **Next.js 15**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

## Live link (one-time setup)

There is no public URL until GitHub Pages is enabled:

1. Open **https://github.com/saharesmailie04-eng/OK/settings/pages**
2. Under **Build and deployment → Source**, choose **Deploy from a branch**
3. Branch: **`gh-pages`** · Folder: **`/ (root)`** · Save
4. Wait ~1 minute, then open:

**https://saharesmailie04-eng.github.io/OK/**

> `localhost` only works on your machine while `npm run dev` is running — it is not a shareable link.

## Workflow

See **[BUILD-WORKFLOW.md](./BUILD-WORKFLOW.md)** for the section-by-section fidelity process:

1. Extract design tokens first (`src/lib/design-tokens.ts`)
2. Rebuild one section at a time with screenshots
3. Use CSS-owned visuals — no Framer stock assets

## Customize

| What | Where |
|------|-------|
| Copy & data | `src/lib/content.ts` |
| Design tokens | `src/lib/design-tokens.ts` + `src/app/globals.css` |
| Pawth visuals | `src/components/visuals/` |
| Sections | `src/components/sections/` |

## Deploy

Connect to [Vercel](https://vercel.com) or run `npm run build && npm run start`.
