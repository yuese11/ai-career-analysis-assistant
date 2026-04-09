import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5fbf8",
          100: "#dcefe5",
          200: "#badfcb",
          300: "#8ecab0",
          400: "#5cad8a",
          500: "#368f6b",
          600: "#287255",
          700: "#215b45",
          800: "#1d4938",
          900: "#193d31"
        },
        ink: "#1f2937",
        sand: "#f7f4ee"
      },
      boxShadow: {
        card: "0 12px 40px rgba(31, 41, 55, 0.08)"
      },
      fontFamily: {
        sans: ["PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
