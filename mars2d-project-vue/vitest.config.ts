import path from "node:path"
import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vitest/config"

// 单元测试只覆盖 src 下的公共函数与 store，不加载 vite.config.ts（避免 mars2d 插件与 dev server 配置）
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@mars": path.resolve(process.cwd(), "src"),
    },
    extensions: [".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
  },
  test: {
    environment: "happy-dom",
    include: ["tests/unit/**/*.spec.ts"],
    clearMocks: true,
  },
})
