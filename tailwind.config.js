/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",             // Pek til HTML-filen i rot
      "./src/**/*.{js,ts,jsx,tsx}" // Pek til alle filer i /src med js, ts, jsx, tsx
    ],
    theme: {
      extend: {},
    },
    plugins: [
      // Hvis du bruker shadcn/ui sin animate-plugin:
      require("tailwindcss-animate"),
    ],
  }
  