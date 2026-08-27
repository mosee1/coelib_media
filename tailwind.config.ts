import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        coelib: {
          bg: "hsl(var(--coelib-bg))",
          elevated: "hsl(var(--coelib-bg-elevated))",
          fg: "hsl(var(--coelib-fg))",
          muted: "hsl(var(--coelib-fg-muted))",
          accent: "hsl(var(--coelib-accent))",
          blue: "hsl(var(--coelib-blue))",
          rule: "hsl(var(--coelib-rule))",
        },
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Space Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
} satisfies Config;
