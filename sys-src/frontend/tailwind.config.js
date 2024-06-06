/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    colors: {
      background: {
        dark: "#1B1B1B",
        DEFAULT: "#202020",
        light: "#272727",
      },
      stroke: "#BEBEBE",
      highlight: {
        dark: "#393A04",
        light: "#4D4f08",
      },
      text: {
        light: "#5e5e5e",
        DEFAULT: "#ffffff",
        dark: "#1B1B1B",
      },
      error: "#ED2626",
      warn: "#F34338",
      success: "#256A14",
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
