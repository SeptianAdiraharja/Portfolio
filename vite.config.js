import path from "path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    ViteImageOptimizer({
      /* Konfigurasi untuk format gambar spesifik */
      png: {
        quality: 80, // Kualitas 80% biasanya titik temu terbaik antara ukuran dan visual
      },
      jpeg: {
        quality: 80,
      },
      jpg: {
        quality: 80,
      },
      webp: {
        lossless: true, // Gunakan lossless jika ingin kualitas maksimal untuk webp
      },
      // Mengonversi semua format ke webp secara otomatis saat build (opsional)
      cache: true,
      cacheLocation: ".charp-cache",
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
