import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages: `npm run build` -> docs/ хавтас руу гаргана (HashRouter ашигласан тул нэмэлт тохиргоо хэрэггүй)
export default defineConfig({
  base: "./",
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "mixed-decls"],
      },
    },
  },
  build: { outDir: "docs", emptyOutDir: true },
});
