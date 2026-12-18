import { version } from "./package.json";
import { dictionary } from "./locale-build";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./",
  define: {
    __LYCO_VERSION__: JSON.stringify(version),
    __GUIDE__: dictionary(new URL("./guide.toml", import.meta.url)),
  },
  plugins: [react(), tailwindcss()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
