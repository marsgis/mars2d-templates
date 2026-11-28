import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3001
  },
  build: {
    // mars2d + leaflet 打包体积约 1MB，属预期大小，放宽告警阈值避免噪音
    chunkSizeWarningLimit: 1500
  },
  optimizeDeps: {
    include: ["mars2d"]
  },
  plugins: [
    react(),
  ],
});