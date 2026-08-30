import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      /* ── Precision & Material colour system (47 tokens) ── */
      colors: {
        background: "#131315",
        surface: "#131315",
        "surface-dim": "#131315",
        "surface-bright": "#39393b",
        "surface-container-lowest": "#0e0e10",
        "surface-container-low": "#1b1b1d",
        "surface-container": "#1f1f21",
        "surface-container-high": "#2a2a2c",
        "surface-container-highest": "#353437",
        "surface-variant": "#353437",
        "surface-tint": "#adc6ff",
        "on-surface": "#e4e2e4",
        "on-surface-variant": "#c1c6d7",
        "on-background": "#e4e2e4",
        "inverse-surface": "#e4e2e4",
        "inverse-on-surface": "#303032",
        outline: "#8b90a0",
        "outline-variant": "#414755",
        primary: "#adc6ff",
        "on-primary": "#002e69",
        "primary-container": "#4b8eff",
        "on-primary-container": "#00285c",
        "inverse-primary": "#005bc1",
        "primary-fixed": "#d8e2ff",
        "primary-fixed-dim": "#adc6ff",
        "on-primary-fixed": "#001a41",
        "on-primary-fixed-variant": "#004493",
        secondary: "#c6c6c7",
        "on-secondary": "#2f3131",
        "secondary-container": "#454747",
        "on-secondary-container": "#b4b5b5",
        "secondary-fixed": "#e2e2e2",
        "secondary-fixed-dim": "#c6c6c7",
        "on-secondary-fixed": "#1a1c1c",
        "on-secondary-fixed-variant": "#454747",
        tertiary: "#ffb595",
        "on-tertiary": "#571e00",
        "tertiary-container": "#ef6719",
        "on-tertiary-container": "#4c1a00",
        "tertiary-fixed": "#ffdbcc",
        "tertiary-fixed-dim": "#ffb595",
        "on-tertiary-fixed": "#351000",
        "on-tertiary-fixed-variant": "#7c2e00",
        error: "#ffb4ab",
        "on-error": "#690005",
        "error-container": "#93000a",
        "on-error-container": "#ffdad6",
      },

      /* ── Typography ── */
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },

      /* ── Layout ── */
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
