## mars-ui 介绍

## 依赖库

- [Ant Design Vue](https://antdv.com/components/overview-cn)：UI 控件库
- [IconPark](https://iconpark.oceanengine.com/official)：UI 图标库

## 将 mars-ui 集成到自己的项目中

> 前提条件：需要 2 个项目的技术栈基本一致，比如 `vue3 + ts + ant-design-vue`。

### 流程概览

需要拷贝的目录和文件：

- `/src/components/mars-ui` 拷贝到 `/src/components/mars-ui`

需要修改自己项目的文件：

- `package.json`
- `vite.config.ts` 或 `vue.config.js`
- `src/main.js`
- 需要加地图的 `vue` 文件

![image](http://mars2d.cn/dev/img/guide/project-vue-hebing.jpg)

### 1. 拷贝 src/components/mars-ui 文件夹

### 2. 在 main.ts 文件中进行集成

```json
import "./components/mars-ui/common";
import MarsUIInstall from "./components/mars-ui";

MarsUIInstall(app);
```

### 3. 安装相关依赖

```json
  "dependencies": {
    "@icon-park/svg": "^1.4.2",
    "@turf/turf": "^7.4.0",
    "ant-design-vue": "^4.2.6",
    "echarts": "^6.1.0",
    "mars2d": "^3.5.0",
    "nprogress": "^0.2.0",
    "vue": "^3.5.44",
    "vue-color-kit": "^1.0.6"
  },
```

### 4. 配置 Vite

```js
export default defineConfig({
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        additionalData: `@import "${path.resolve(__dirname, "src/components/mars-ui/base.less")}";`
      }
    }
  },
  plugins: [vue()]
})
```

### 5. 使用

参考示例，使用对应的组件标签。

基础项目已经基本保证不会影响外部样式；此处需要处理的是自己项目中的全局样式对 Mars2D 相关组件的影响，修改相关 CSS 保证基础项目 UI 正常即可。
