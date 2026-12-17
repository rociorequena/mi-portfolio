// conecta postcss con tailwind v4 para que funcione el @import "tailwindcss" de globals.css
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
