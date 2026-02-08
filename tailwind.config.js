/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        solutions: {
          primary: "#2563eb",
          "primary-content": "#ffffff",
          accent: "#248DAC",
          neutral: "#1a1a1a",
          "base-100": "#f5f5f4",
          "base-200": "#ebebea",
        },
      },
    ],
    darkTheme: false,
    base: true,
    styled: true,
    utils: true,
  },
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb', // Royal Blue
          dark: '#1d4ed8',
        },
        accent: '#248DAC',
        charcoal: '#1a1a1a',
        'off-white': '#f5f5f4',
        'surface': '#ebebea',
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'industrial': '6px',
        'card': '8px',
      },
      borderWidth: {
        'industrial': '2px',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
        'industrial': '4px 4px 0 0 #248DAC',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      transitionDuration: {
        '250': '250ms',
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(to right, rgb(26 26 26 / 0.04) 1px, transparent 1px),
         linear-gradient(to bottom, rgb(26 26 26 / 0.04) 1px, transparent 1px)`,
        'grid-pattern-dark': `linear-gradient(to right, rgb(255 255 255 / 0.06) 1px, transparent 1px),
         linear-gradient(to bottom, rgb(255 255 255 / 0.06) 1px, transparent 1px)`,
      },
      backgroundSize: {
        'grid': '24px 24px',
      },
    },
  },
}
