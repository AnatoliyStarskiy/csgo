import path, { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: ".",
  base: "./",
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/scss/utils/variables" as *; @use "@/scss/utils/mixins" as *;`,
      },
    },
  },
  server: {
    port: 5173,
    open: true,
    strictPort: true,
  },
  build: {
    outDir: "dist",
    sourcemap: true,
    assetsInlineLimit: 4096, // 0 — если не хочешь инлайна base64
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html")
      },
      output: {
        entryFileNames: "js/[name]-[hash].js",
        chunkFileNames: "js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          const rel = assetInfo.name || "";
          const ext = path.extname(rel).slice(1).toLowerCase();

          if (ext === "css") return "css/[name]-[hash][extname]";
          if (/(woff2?|ttf|otf|eot)$/.test(ext)) return "fonts/[name]-[hash][extname]";

          // SVG-иконки, пришедшие из src/icons → в dist/icons/
          if (ext === "svg" && /[/\\]icons[/\\]/.test(rel)) {
            return "icons/[name]-[hash][extname]";
          }

          // Остальные изображения → dist/img/
          if (/(png|jpe?g|gif|svg|webp|avif|ico)$/.test(ext)) {
            return "img/[name]-[hash][extname]";
          }

          // Прочее (pdf/json и т.д.)
          return "assets/[name]-[hash][extname]";
        },
        manualChunks: {
          vendor: ["swiper", "just-validate"],
        },
      },
    },
    cssCodeSplit: true,
    manifest: false,
    emptyOutDir: true,
  },
});
