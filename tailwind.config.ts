import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Media Wave Technologies brand palette */
        mw: {
          white: "#FFFFFF",
          surface: "#F4F7FB",
          "surface-alt": "#E9EFF7",
          border: "#DCE4F0",
          "border-strong": "#C3CFE2",
          navy: "#222A55",
          "navy-deep": "#141A38",
          ink: "#222A55",
          muted: "#505B78",
          subtle: "#6C7794",
          blue: "#0074B7",
          "blue-mid": "#0088D1",
          cyan: "#00ACFD",
          "cyan-hover": "#0095DB",
          "cyan-bright": "#00BBEE",
          "cyan-light": "#83D6FC",
          "cyan-tint": "#E6F7FF",
          "cyan-ink": "#141A38",
          coral: "#E97462",
          "coral-hover": "#D9614E",
          "coral-ink": "#141A38",
          error: "#C4322B",
          "error-bg": "#FEF2F2",
        },
        /* Admin workspace palette tokens (Stitch UI) */
        admin: {
          bg: "#F7F9FF",
          surface: "#FFFFFF",
          "surface-low": "#F1F4FA",
          "surface-mid": "#EBEEF4",
          border: "#DBE3EE",
          ink: "#0A1F44",
          muted: "#3F4850",
          subtle: "#707881",
          primary: "#006194",
          "primary-hover": "#007BB9",
          cyan: "#0096D6",
          tint: "#E7F2FF",
          "tint-ink": "#003351",
          success: "#0F766E",
          "success-bg": "#CCFBF1",
          "success-ink": "#115E59",
          warning: "#B45309",
          "warning-bg": "#FEF3C7",
          "warning-ink": "#92400E",
          error: "#BA1A1A",
          "error-bg": "#FFDAD6",
          "error-ink": "#93000A",
        },
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "10px",
        lg: "14px",
        xl: "20px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "56px",
        "section-lg": "96px",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        headline: ["var(--font-poppins)", "system-ui", "sans-serif"],
        title: ["var(--font-poppins)", "system-ui", "sans-serif"],
        serif: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-poppins)", "system-ui", "sans-serif"],
        label: ["var(--font-poppins)", "system-ui", "sans-serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        mono: ["var(--font-poppins)", "system-ui", "sans-serif"],
        "hero-heading": [
          "var(--font-space-grotesk)",
          "var(--font-poppins)",
          "system-ui",
          "sans-serif",
        ],
        "hero-body": ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "hero-fluid": [
          "clamp(2.25rem, 3.8vw, 3.75rem)",
          { lineHeight: "1.08", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "hero-desktop": [
          "clamp(2.25rem, 3.8vw, 3.75rem)",
          { lineHeight: "1.08", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "hero-tablet": [
          "clamp(2.125rem, 3.5vw, 3.375rem)",
          { lineHeight: "1.12", letterSpacing: "-0.015em", fontWeight: "700" },
        ],
        "hero-mobile": [
          "clamp(2.125rem, 7vw, 2.75rem)",
          { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "display-md": [
          "clamp(1.75rem, 2.5vw, 2.375rem)",
          { lineHeight: "1.18", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "display-md-mobile": [
          "clamp(1.625rem, 5vw, 2rem)",
          { lineHeight: "1.22", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "headline-lg": [
          "clamp(1.625rem, 2.3vw, 2.25rem)",
          { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "clamp(1.5rem, 4.5vw, 1.875rem)",
          { lineHeight: "1.22", letterSpacing: "-0.01em", fontWeight: "700" },
        ],
        "headline-md": [
          "clamp(1.25rem, 1.6vw, 1.5rem)",
          { lineHeight: "1.28", letterSpacing: "-0.005em", fontWeight: "600" },
        ],
        "title-lg": [
          "clamp(1.0625rem, 1.3vw, 1.25rem)",
          { lineHeight: "1.35", letterSpacing: "0em", fontWeight: "600" },
        ],
        "body-lg": [
          "clamp(1rem, 1.1vw, 1.125rem)",
          { lineHeight: "1.7", letterSpacing: "0em", fontWeight: "400" },
        ],
        "body-md": [
          "0.9375rem",
          { lineHeight: "1.7", letterSpacing: "0em", fontWeight: "400" },
        ],
        "body-sm": [
          "clamp(0.8125rem, 0.88vw, 0.875rem)",
          { lineHeight: "1.5", letterSpacing: "0em", fontWeight: "400" },
        ],
        "nav-fluid": [
          "clamp(1rem, 1.06vw, 1.0625rem)",
          { lineHeight: "1.25", letterSpacing: "0.01em", fontWeight: "600" },
        ],
        "label-lg": [
          "clamp(0.875rem, 0.95vw, 0.9375rem)",
          { lineHeight: "1.2", letterSpacing: "0.04em", fontWeight: "600" },
        ],
        "label-md": [
          "clamp(0.8125rem, 0.88vw, 0.875rem)",
          { lineHeight: "1.4", letterSpacing: "0.04em", fontWeight: "500" },
        ],
        "label-sm": [
          "clamp(0.8125rem, 0.85vw, 0.875rem)",
          { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "160ms",
        "surface-enter": "360ms",
        "surface-exit": "200ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
  plugins: [forms],
};

export default config;
