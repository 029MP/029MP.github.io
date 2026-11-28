import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
const root = fileURLToPath(new URL(".", import.meta.url));
export default defineConfig({
  root: root + "web",
  publicDir: root + "public",
  resolve: { alias: { "/src": root + "src" } },
  server: { fs: { allow: [root] } },
  build: { outDir: root + "dist", emptyOutDir: true },
  plugins: [react(), tailwind()],
});
