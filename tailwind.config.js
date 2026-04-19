/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
      extend: {
          "colors": {
              "surface-container-low": "#ffecee",
              "surface-bright": "#fff4f4",
              "on-primary-fixed": "#000000",
              "surface": "#fff4f4",
              "outline": "#a06773",
              "surface-container-high": "#ffd9df",
              "on-primary-fixed-variant": "#60000f",
              "on-error-container": "#520c00",
              "primary-fixed": "#ff7576",
              "surface-dim": "#ffc6d0",
              "on-tertiary": "#faefff",
              "secondary-fixed": "#ffc2cd",
              "on-secondary-fixed-variant": "#902b4a",
              "surface-variant": "#ffd1d9",
              "primary": "#b6112a",
              "error-dim": "#b92902",
              "on-error": "#ffefec",
              "on-surface": "#4c212c",
              "tertiary": "#7144aa",
              "on-secondary-container": "#842141",
              "secondary-container": "#ffc2cd",
              "inverse-surface": "#24020c",
              "on-secondary-fixed": "#6a0a2e",
              "surface-tint": "#b6112a",
              "primary-container": "#ff7576",
              "surface-container-lowest": "#ffffff",
              "primary-dim": "#a30021",
              "on-secondary": "#ffeff0",
              "inverse-on-surface": "#ca8c98",
              "secondary-fixed-dim": "#ffadbe",
              "on-tertiary-fixed-variant": "#4d1c85",
              "tertiary-fixed-dim": "#bd8df9",
              "outline-variant": "#dc9ca8",
              "error-container": "#f95630",
              "on-background": "#4c212c",
              "surface-container": "#ffe1e5",
              "on-primary-container": "#4e000a",
              "secondary-dim": "#8f2a49",
              "on-surface-variant": "#814c58",
              "inverse-primary": "#ff525a",
              "surface-container-highest": "#ffd1d9",
              "on-tertiary-fixed": "#25004b",
              "on-tertiary-container": "#440f7c",
              "primary-fixed-dim": "#ff595f",
              "on-primary": "#ffefee",
              "tertiary-container": "#c99dff",
              "tertiary-fixed": "#c99dff",
              "error": "#b02500",
              "secondary": "#9e3654",
              "background": "#fff4f4",
              "tertiary-dim": "#65379d"
          },
          "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
          },
          "fontFamily": {
              "headline": ["Plus Jakarta Sans", "sans-serif"],
              "body": ["Inter", "sans-serif"],
              "label": ["Inter", "sans-serif"]
          }
      }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
