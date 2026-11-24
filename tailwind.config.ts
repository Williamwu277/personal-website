import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: [
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/blog/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        textlight: "var(--textlight)",
        frontpage: "var(--frontpage)",
        surface: "var(--surface)",
        hover: "var(--hover)",
        divider: "var(--divider)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
      fontFamily: {
        title: ['var(--font-monoton)', 'sans-serif'],
        clean: ['var(--font-inter)', 'sans-serif']
      }
    },
  },
  plugins: [typography],
} satisfies Config;
