# Pawth Build Workflow

This project follows a **section-by-section fidelity** approach — not a one-shot clone.

## 1. Stack

- **Next.js 15** — App Router, SSR-ready for Plaid / auth / AI later
- **Tailwind CSS v4** — design tokens in `src/app/globals.css` + `tailwind.config.ts`
- **Framer Motion** — the npm library for Framer-style scroll/entrance animations

## 2. Design tokens first

Tokens are extracted from the reference site and live in:

| File | Purpose |
|------|---------|
| `src/lib/design-tokens.ts` | Source of truth (colors, type scale, radii, spacing, shadows, gradients) |
| `src/app/globals.css` | `@theme` variables consumed by Tailwind |
| `tailwind.config.ts` | Editor autocomplete + documentation |

**Do not build a new section until tokens are confirmed.**

## 3. Section-by-section rebuild

For each section:

1. Screenshot desktop **and** mobile from the reference
2. Open Cursor with: screenshot + tokens + `"Build this [section] with exact spacing and typography"`
3. One section per prompt — not the whole page

### Progress

| Section | Status |
|---------|--------|
| Design tokens | ✅ Extracted |
| Hero | ✅ Rebuilt (Pawth visuals, CSS glows) |
| Comparison | 🔄 Copy updated, polish pending |
| Features | 🔄 Structure done, pixel-pass pending |
| Overview | ✅ Pawth dashboard mockup |
| How It Works | 🔄 Structure done |
| Security | 🔄 Structure done |
| Use Cases | 🔄 Structure done |
| Integrations | 🔄 Structure done |
| Stats | 🔄 Structure done |
| Testimonials | 🔄 Structure done |
| Pricing | 🔄 Structure done |
| FAQ | 🔄 Structure done |
| Footer | ✅ Pawth branding |

## 4. Assets policy

- **No** `framerusercontent.com` stock photos or fintech mockups
- **Yes** CSS gradients, glows, and `src/components/visuals/` components
- Replace dashboard/phone imagery with Pawth-specific CSS mockups
- Add real Pawth screenshots when the product UI exists

## 5. Run locally

```bash
npm install
npm run dev
```

Open **http://localhost:3000**
