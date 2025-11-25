import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Map CSS variables to Tailwind
        'card-black': 'var(--color-card-black)',
        'card-red': 'var(--color-card-red)',
        'gold': 'var(--color-gold)',
        'cream': 'var(--color-cream)',
        'felt': 'var(--color-felt)',
      },
      fontFamily: {
        display: 'var(--font-display)',
        body: 'var(--font-body)',
      },
      borderRadius: {
        'card': 'var(--card-radius)',
        'card-sm': 'var(--card-radius-sm)',
        'card-lg': 'var(--card-radius-lg)',
      },
      boxShadow: {
        'card': 'var(--card-shadow)',
        'card-lg': 'var(--card-shadow-lg)',
        'card-gold': 'var(--card-shadow-gold)',
      },
      aspectRatio: {
        'card': '2.5 / 3.5',
      },
    },
  },
  plugins: [],
};

export default config;
