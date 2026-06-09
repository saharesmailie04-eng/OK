import type { Config } from "tailwindcss";
import { tokens } from "./src/lib/design-tokens";

/**
 * Tailwind v4 reads most tokens from globals.css @theme.
 * This file documents the extracted Framer values and keeps
 * editor autocomplete for custom utilities.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: tokens.colors.primary,
        "primary-dark": tokens.colors.primaryDark,
        "primary-light": tokens.colors.primaryLight,
        accent: tokens.colors.accent,
        "accent-alt": tokens.colors.accentAlt,
        dark: tokens.colors.dark,
        "dark-soft": tokens.colors.darkSoft,
        body: tokens.colors.body,
        muted: tokens.colors.muted,
        surface: tokens.colors.surface,
        "surface-alt": tokens.colors.surfaceAlt,
        "surface-blue": tokens.colors.surfaceBlue,
      },
      fontFamily: {
        heading: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
        accent: ["var(--font-geist)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: [tokens.fontSize.hero, { lineHeight: tokens.lineHeight.tight }],
        "hero-md": [tokens.fontSize.heroMd, { lineHeight: tokens.lineHeight.tight }],
        "hero-sm": [tokens.fontSize.heroSm, { lineHeight: tokens.lineHeight.tight }],
        h2: [tokens.fontSize.h2, { lineHeight: tokens.lineHeight.snug }],
        "h2-sm": [tokens.fontSize.h2Sm, { lineHeight: tokens.lineHeight.snug }],
      },
      borderRadius: {
        sm: tokens.radius.sm,
        md: tokens.radius.md,
        lg: tokens.radius.lg,
        xl: tokens.radius.xl,
      },
      maxWidth: {
        container: tokens.maxWidth.container,
        content: tokens.maxWidth.content,
        narrow: tokens.maxWidth.narrow,
      },
      boxShadow: {
        card: tokens.shadow.card,
        "card-hover": tokens.shadow.cardHover,
        button: tokens.shadow.button,
        glow: tokens.shadow.glow,
      },
      spacing: {
        section: tokens.spacing.sectionY,
        "section-sm": tokens.spacing.sectionYSm,
      },
    },
  },
};

export default config;
