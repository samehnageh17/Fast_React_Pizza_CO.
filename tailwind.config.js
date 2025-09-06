/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      pizza: "Roboto Mono,monospace",
    },
    extend: {
      // colors: "#123456",
      fontSize: ["8rem", { lineHeight: "1" }],
      height: {
        screen: "100dvh",
      },
    },
  },
  plugins: [],
};
