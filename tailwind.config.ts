import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['serif'],
        'mono': ['monospace'],
      },
      colors: {
        'galakei-bg': '#f0f0f0',
        'galakei-text': '#000000',
        'galakei-border': '#666666',
        'galakei-link': '#0000ff',
        'galakei-hover': '#ff0000',
      },
    },
  },
  plugins: [],
};
export default config;
