/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F",
        card: "#13131A",
        accent: "#6C63FF",
        "accent-2": "#00D4FF",
        "text-primary": "#FFFFFF",
        "text-secondary": "#8B8B9E",
        success: "#00C896",
        error: "#FF4757",
      },
    },
  },
  plugins: [],
};
