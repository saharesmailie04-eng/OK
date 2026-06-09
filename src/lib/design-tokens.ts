/**
 * Design tokens extracted from fintechx-wbs.framer.website
 * Source: Framer published CSS modules + computed style audit.
 * Use these before building any section — layout fidelity depends on them.
 */
export const tokens = {
  colors: {
    primary: "#0099ff",
    primaryRgb: "0, 153, 255",
    primaryDark: "#007acc",
    primaryLight: "#5290f4",
    accent: "#3b82f6",
    accentAlt: "#406ae4",
    dark: "#1d1d1d",
    darkSoft: "#323232",
    body: "#4d585f",
    muted: "#bababa",
    mutedLight: "#a5a5a5",
    white: "#ffffff",
    black: "#000000",
    surface: "#edf1f4",
    surfaceAlt: "#dde5ed",
    surfaceBlue: "#e2f5ff",
    success: "#10b981",
    danger: "#f51c23",
    warning: "#ff8b06",
  },
  fonts: {
    heading: "Bricolage Grotesque",
    body: "Inter",
    display: "Inter Display",
    accent: "Geist",
  },
  fontSize: {
    hero: "86px",
    heroMd: "72px",
    heroSm: "60px",
    h2: "60px",
    h2Sm: "40px",
    h3: "32px",
    h4: "28px",
    bodyLg: "20px",
    body: "18px",
    bodySm: "16px",
    caption: "14px",
    micro: "12px",
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: "1.05",
    snug: "1.2",
    normal: "1.3",
    relaxed: "1.5",
    loose: "1.6",
  },
  letterSpacing: {
    tight: "-0.02em",
    normal: "0em",
    wide: "0.05em",
    wider: "0.1em",
  },
  radius: {
    sm: "10px",
    md: "14px",
    lg: "20px",
    xl: "30px",
    full: "9999px",
  },
  spacing: {
    sectionY: "120px",
    sectionYSm: "80px",
    containerX: "30px",
    gapXs: "6px",
    gapSm: "10px",
    gapMd: "20px",
    gapLg: "30px",
    gapXl: "40px",
    gap2xl: "50px",
    gap3xl: "70px",
  },
  maxWidth: {
    container: "1280px",
    content: "960px",
    narrow: "720px",
  },
  shadow: {
    card: "0 4px 24px rgba(0, 0, 0, 0.06)",
    cardHover: "0 8px 40px rgba(0, 153, 255, 0.12)",
    button: "0 4px 14px rgba(0, 153, 255, 0.25)",
    glow: "0 0 80px rgba(0, 153, 255, 0.15)",
  },
  gradients: {
    hero: "linear-gradient(180deg, #e2f5ff 0%, #edf1f4 45%, #ffffff 100%)",
    heroGlow:
      "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(0, 153, 255, 0.12) 0%, transparent 70%)",
    cardShine:
      "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(237,241,244,0.6) 100%)",
    darkSection: "linear-gradient(180deg, #1d1d1d 0%, #323232 100%)",
    primaryButton: "linear-gradient(135deg, #0099ff 0%, #3b82f6 100%)",
  },
  motion: {
    ease: [0.22, 1, 0.36, 1] as const,
    duration: 0.5,
    durationSlow: 0.8,
  },
} as const;

export type DesignTokens = typeof tokens;
