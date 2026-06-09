# FintechX

A clean React rebuild of the [FintechX Framer template](https://fintechx-wbs.framer.website/) — built with Next.js, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 15** (App Router)
- **Tailwind CSS v4**
- **Framer Motion** for scroll and entrance animations
- **TypeScript**

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├── app/              # Next.js app router (layout, page, globals)
├── components/
│   ├── layout/       # Navbar, Footer
│   ├── sections/     # Homepage sections
│   └── ui/           # Shared UI primitives
└── lib/
    ├── content.ts    # All copy and data (easy to customize)
    ├── images.ts     # Image URLs from Framer CDN
    └── utils.ts      # cn() helper
```

## Customization

- **Copy & content**: Edit `src/lib/content.ts`
- **Images**: Update URLs in `src/lib/images.ts` or replace with local files in `public/`
- **Colors & fonts**: Tweak design tokens in `src/app/globals.css`
- **Sections**: Each homepage block lives in `src/components/sections/`

## Deploy

Deploy to [Vercel](https://vercel.com) by connecting this repository. No environment variables required for the static marketing site.

## License

Design inspired by the free [FintechX template by Webestica](https://www.framer.com/marketplace/templates/fintechx/) on Framer Marketplace.
