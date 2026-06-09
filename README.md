# Pawth

A clean rebuild of the [FintechX Framer template](https://fintechx-wbs.framer.website/) layout — rebranded and rebuilt for **Pawth**, a pet care platform.

Built with **Next.js 15**, **Tailwind CSS v4**, and **Framer Motion**.

## Quick start

```bash
npm install
npm run dev
```

Open **http://localhost:3000**

> If the page won't load, make sure you're on the `cursor/fintechx-rebuild-f75c` branch and ran `npm install` first.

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
