<p align="center">
<img src="http://mars2d.cn/logo.png" width="300px" />
</p>

<p align="center">基于 Vue3.x + Vite 的 Mars2D🌎最简项目模板</p>

<p align="center">
<a target="_black" href="https://github.com/marsgis/mars2d">
<img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars2d?style=flat&logo=github">
</a>
<a target="_black" href="https://www.npmjs.com/package/mars2d">
<img alt="Npm downloads" src="https://img.shields.io/npm/dt/mars2d?style=flat&logo=npm">
</a>
<a target="_black" href="https://www.npmjs.com/package/mars2d">
<img alt="Npm version" src="https://img.shields.io/npm/v/mars2d.svg?style=flat&logo=npm&label=version"/>
</a>
</p>

> 本模板已收录于 [mars2d-templates](../README.md) 仓库的 `mars2d-template-vue/` 目录，下文命令均在该目录内执行；也可以只拷贝该目录，作为独立项目使用。

## 建议环境配置

1. 推荐使用 Visual Studio Code 编辑器
2. 推荐安装 ESlint、Volar 插件（如果已经安装 Vetur 插件，需要禁用）并将格式化工具设置为 eslint （settings.json 配置如下）

```json
"[vue]": {
    "editor.defaultFormatter": "dbaeumer.vscode-eslint"
},
"[typescript]": {
    "editor.defaultFormatter": "dbaeumer.vscode-eslint"
},
"[javascript]": {
    "editor.defaultFormatter": "dbaeumer.vscode-eslint"
},
```

## 运行命令

请使用 Node.js 20.19 及以上版本（Vite 8 要求）。

### 首次运行前安装依赖

```
npm i
```

### 启动开发环境

```
npm run dev
```

启动后访问 <http://localhost:3000/>。

### 打包构建

```
npm run build
```

### 运行效果

> 模板运行后即为最简 demo，包含基础地图展示与常用矢量图形示例。

## 如何集成到自己已有的项目中

1. ### 安装 mars2d 依赖包

```bash
npm install mars2d   //或  cnpm install mars2d   或  yarn add mars2d
```

2. ### 拷贝文件
   > 场景配置文件：`public/config/config.json`

> 地图组件文件：`src/components/mars-work/mars2d-map.vue`

3. ### 需要的组件中引入 Map 组件创建地图

参考 `src/App.vue` 文件引入 Map 组件和构造创建地图，主要关注下面代码处

```javascript
// script
import * as mars2d from "mars2d";
import Mars2dMap from "./components/mars-work/mars2d-map.vue";

const configUrl = "config/config.json";
const marsOnload = (map) => {
  // 地图构造完成后，在此编写后续业务逻辑
};
```

```html
<!-- template -->
<Mars2dMap :url="configUrl" map-key="test" @onload="marsOnload" />
```

4. ### 使用 mars2d

在任意位置直接按需引入 mars2d 及其内部依赖的 Leaflet 使用

```javascript
import * as mars2d from "mars2d";
const L = mars2d.L; // Leaflet 对象
```

## Mars2D 是什么

`Mars2D平台` 是一款免费的二维地图客户端开发平台，基于[Leaflet](http://leafletjs.com/)优化提升与B/S架构设计，支持多行业扩展的轻量级高效能GIS开发平台，提供了全新的大数据可视化、实时流数据可视化功能，通过本平台可快速实现浏览器和移动端上美观、流畅的地图呈现与空间分析，完成平台在不同行业的灵活应用。

### 相关网站

- Mars2D 官网：[http://mars2d.cn](http://mars2d.cn)

- Mars2D 开源项目列表：[https://github.com/marsgis/mars2d](https://github.com/marsgis/mars2d)


## 📄 开源协议 / License

### 1. 本项目授权
本仓库项目源代码基于 **Apache License 2.0** 完全开源（见根目录 `LICENSE`），
在遵守协议的前提下，可自由使用、修改、分发和再授权，**包括用于商业目的**。

### 2. Mars2D SDK 为独立授权
各模板运行时依赖的 **Mars2D SDK 核心类库**（`mars2d`，通过 `npm install mars2d`安装或 CDN 引入）是独立授权的产品，不属于本项目开源代码：
- 免费版：可正常商用，但**必须保留**页面 Logo 和 F12 控制台版权信息，不得移除或遮挡；
- 商业授权版：可去除 Logo、将版权信息替换为贵单位名称，并提供盖章授权文件。如有需要请购买 Mars2D SDK 商业授权 👉 <http://mars2d.cn/buy.html>
