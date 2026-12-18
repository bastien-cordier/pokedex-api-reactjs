/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        shell: "#D81F2C",
        "shell-dark": "#A5121D",
        "shell-deep": "#6E0A12",
        bezel: "#EBE7DE",
        screen: "#0E191D",
        "screen-line": "#1D2E34",
        phosphor: "#74F7B4",
        lcd: "#A8C77C",
        "lcd-ink": "#1E3815",
      },
      fontFamily: {
        sans: ['"Chakra Petch"', "ui-sans-serif", "system-ui", "sans-serif"],
        pixel: ["Silkscreen", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
