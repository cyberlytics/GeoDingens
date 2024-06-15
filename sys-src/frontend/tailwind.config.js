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
      red: {
        DEFAULT: "#ca0303",
        dark: "#870000",
      },
      green: {
        DEFAULT: "#1f530e",
        dark: "#1b470c",
      },
      critical: {
        DEFAULT: "#ED2626",
        dark: "#ba1616",
      },
      warn: {
        DEFAULT: "#e4b42d",
        dark: "#ae8200",
      },
      success: {
        DEFAULT: "#256A14",
        dark: "#1f530e",
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
