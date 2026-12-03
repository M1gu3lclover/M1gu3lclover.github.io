import { defineConfig } from "astro/config";

export default defineConfig({
  // Cambia esta URL si publicas en un dominio propio; si usas una subruta
  // de GitHub Pages (ej. https://usuario.github.io/portfolio), añade también `base: "/portfolio"`.
  site: "https://m1gu3lclover.github.io",
  outDir: "dist",
  devToolbar: {
    enabled: false,
  },
});
