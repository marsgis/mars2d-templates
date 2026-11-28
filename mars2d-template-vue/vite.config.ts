import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000
  },
  optimizeDeps: {
    include: ["mars2d"]
  },
  plugins: [
    vue()
  ]
})
