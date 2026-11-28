import pluginVue from "eslint-plugin-vue"
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript"

// ESLint 10 只支持扁平配置；规则按模板实际代码规模收敛，保留 Vue 必要规则与 TS 推荐规则
export default defineConfigWithVueTs(
  {
    ignores: ["dist/**", "node_modules/**", "public/**"]
  },
  pluginVue.configs["flat/essential"],
  vueTsConfigs.recommended,
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/ban-ts-comment": "off",
      "no-console": "off"
    }
  }
)
