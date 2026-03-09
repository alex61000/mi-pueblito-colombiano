import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'col-yellow': '#FCD116',
        'col-blue':   '#003087',
        'col-red':    '#CE1126',
        'warm-cream': '#FDF6EC',
        'warm-brown': '#5C3D2E',
      },
    },
  },
  plugins: [],
};
export default config;
