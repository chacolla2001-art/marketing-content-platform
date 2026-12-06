import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#faf2f1",
          100: "#f4e4e0",
          200: "#eac9c2",
          300: "#dca599",
          400: "#cd8070",
          500: "#c1624d",
          600: "#B84A32",
          700: "#9c402d",
          800: "#803628",
          900: "#662d23",
          950: "#49221e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
