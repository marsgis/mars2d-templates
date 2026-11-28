/// <reference types="vite/client" />

declare module "*.vue" {
  import type { DefineComponent } from "vue"
  // Vite 已能推断 SFC 类型，此声明用于 tsconfig 未开启 Vue 语言服务时的兜底
  const component: DefineComponent<object, object, any>
  export default component
}
