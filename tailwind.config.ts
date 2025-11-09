import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // wired up via CSS variables from next/font in layout.tsx
        sans: ["var(--font-jakarta)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      colors: {
        bg: "#0A0F1A",
        surface: "#0F1626",
        surfaceAlt: "#101726",
        border: "#1D2A3B",
        text: {
          DEFAULT: "#E6EEF7",
          muted: "#9BB0C5",
          weak: "#7B8FA6"
        },
        // neon cyan → soft indigo accent
        accent: {
          DEFAULT: "#7EE7FB",
          2: "#6EA8FF",
          3: "#8B5CF6",
          ring: "rgba(126,231,251,0.35)"
        },
        good: "#22C55E",
        bad: "#EF4444",
        tooltip: "#0B1220"
      },
      boxShadow: {
        card: "0 10px 30px rgba(0,0,0,0.35)",
        glow: "0 0 0 6px rgba(126,231,251,0.10)"
      },
      keyframes: {
        flashUp: { "0%": { backgroundColor: "rgba(34,197,94,0.30)" }, "100%": { backgroundColor: "transparent" } },
        flashDown: { "0%": { backgroundColor: "rgba(239,68,68,0.30)" }, "100%": { backgroundColor: "transparent" } }
      },
      animation: {
        flashUp: "flashUp .6s ease-out",
        flashDown: "flashDown .6s ease-out"
      }
    }
  },
  plugins: []
};

export default config;
