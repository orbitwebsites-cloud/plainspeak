/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { ink: "#0f172a", accent: "#0d9488", crisis: "#b91c1c" },
      maxWidth: { page: "720px" },
    },
  },
  plugins: [],
};
