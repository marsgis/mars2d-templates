<p align="center">
  <img src="//mars2d.cn/logo.png" width="300px" />
</p>

<p align="center">Mars2D 多技术栈项目模板合集（原生 JS / Vue / React / Angular / Electron / uni-app）</p>

<p align="center">
  <a target="_black" href="https://github.com/marsgis/mars2d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars2d?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars2d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars2d.svg?style=flat&logo=npm&label=version" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars2d">
    <img alt="Npm downloads" src="https://img.shields.io/npm/dt/mars2d?style=flat&logo=npm" />
  </a>
  <a target="_black" href="./LICENSE">
    <img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue" />
  </a>
</p>

[**English**](./README_EN.md) | [**中文**](./README.md)

## 简介

本仓库汇总了 [Mars2D 平台](http://mars2d.cn) 在不同前端技术栈下的项目模板，用于快速搭建二维地图 / 二维 GIS 应用。所有模板共用同一套 Mars2D SDK 能力，区别只在技术栈与工程组织方式。

仓库中的目录分为两类：

- **`mars2d-project-*`**：功能完整的基础项目，包含 widget 模块化架构、常用地图工具与业务示例，适合作为实际项目的起点。
- **`mars2d-template-*`**：最简模板，只保留一个二维地图页面和最小工程配置，适合快速验证技术栈、或集成到已有项目中。

## 目录一览

| 目录 | 技术栈 | 说明 | 开发启动 | 访问地址 |
| --- | --- | --- | --- | --- |
| [mars2d-project-es5](./mars2d-project-es5/README.md) | 原生 JS + gulp | 基础项目（widget 模块化，ES5 构建） | `npm run serve` | <http://localhost:8080> |
| [mars2d-project-vue](./mars2d-project-vue/README.md) | Vue 3 + TypeScript + Vite 8 | 基础项目（Vue 版） | `npm run dev` | <http://localhost:2002> |
| [mars2d-template-angular](./mars2d-template-angular/README.md) | Angular 22 | 最简模板 | `npm run serve` | <http://localhost:3003> |
| [mars2d-template-electron](./mars2d-template-electron/README.md) | Vue 3 + Electron 45 | 桌面端 CS 程序模板 | `npm run dev` | <http://localhost:9080>（渲染进程） |
| [mars2d-template-es5](./mars2d-template-es5/README.md) | 原生 JS（静态页面） | 最简模板，无需构建 | `npm run serve` | <http://localhost:8081> |
| [mars2d-template-react](./mars2d-template-react/README.md) | React 19 + Vite 8 | 最简模板 | `npm run dev` | <http://localhost:3001> |
| [mars2d-template-uni-app](./mars2d-template-uni-app/README.md) | uni-app | 移动端模板（HBuilderX） | HBuilderX 运行 | HBuilderX 内置浏览器 / 手机 |
| [mars2d-template-vue](./mars2d-template-vue/README.md) | Vue 3 + Vite 8 | 最简模板 | `npm run dev` | <http://localhost:3000> |

> 端口在各项目配置中固定，便于同时启动多个模板做对比。若端口被占用，可修改对应 `vite.config.ts` / `angular.json` / 启动命令中的端口。

## 快速开始

### 1. 准备环境

- Node.js：**推荐 Node 24 LTS**（Angular 22 要求 ^22.22.3、^24.15.0 或 >=26.0.0；Vite 8 项目要求 20.19+，ES5 项目 18+ 即可）
- npm 10 及以上（或 yarn / pnpm）
- 浏览器：Chrome / Edge 等支持现代 Web 标准的浏览器

### 2. 获取代码

```bash
git clone https://github.com/marsgis/mars2d-templates.git
cd mars2d-templates
```

国内可使用 Gitee 镜像：

```bash
git clone https://gitee.com/marsgis/mars2d-templates.git
cd mars2d-templates
```

### 3. 运行任意一个项目

以 Vue 最简模板为例：

```bash
cd mars2d-template-vue
npm install
npm run dev
```

浏览器打开 <http://localhost:3000> 即可看到二维地图。

其他项目同理，只需替换目录名与启动命令（见上表）。

### 4. 构建生产包

```bash
cd mars2d-template-vue
npm run build      # 产物默认输出到 dist/
npm run preview    # 本地预览构建产物（Vite 项目）
```

- `mars2d-project-es5` 使用 `npm run build`（gulp）生成 `dist/`；
- `mars2d-project-vue` 的 `build` 会先执行 `vue-tsc` 与 `eslint`，再生成 `dist/`；
- `mars2d-template-angular` 使用 `npm run build` 生成 `dist/mars2d-angular-template/`；
- `mars2d-template-electron` 使用 `npm run build` 生成 `dist/electron/` 与安装包 `build/`，打包配置见 `build.json`。

## 仓库结构

```text
mars2d-templates/
├── LICENSE                        # Apache-2.0（本仓库项目代码）
├── README.md                      # 中文说明（本文件）
├── README_EN.md                   # English README
├── .gitignore                     # 跨子项目通用的依赖 / 产物忽略规则
├── mars2d-project-es5/            # 原生 JS 基础项目
├── mars2d-project-vue/            # Vue 基础项目
├── mars2d-template-angular/       # Angular 最简模板
├── mars2d-template-electron/      # Electron 桌面端模板
├── mars2d-template-es5/           # 原生 JS 最简模板（静态页面）
├── mars2d-template-react/         # React 最简模板
├── mars2d-template-uni-app/       # uni-app 移动端模板
└── mars2d-template-vue/           # Vue 最简模板
```

每个子目录都是一份可独立使用的工程，包含自己的 `package.json`、配置与 README；子目录的 `.gitignore` 只负责该项目自身的特殊产物，通用规则由根目录 `.gitignore` 兜底。

## 环境与常见问题

### Node 版本

| 项目 | 建议 Node 版本 | 说明 |
| --- | --- | --- |
| mars2d-project-vue | 20.19+ | Vite 8 要求 |
| mars2d-project-es5 | 18+ | gulp 5 |
| mars2d-template-vue / react | 20.19+ | Vite 8 要求 |
| mars2d-template-angular | 22.22.3+ / 24.15+ / 26+ | Angular 22 的 engines 要求 |
| mars2d-template-electron | 20.19+ | Vite 8 / Electron 45 |
| mars2d-template-es5 | 18+ | http-server |

### 端口被占用

各项目端口见「目录一览」。可 `npm run dev -- --port 3010` 临时换端口，或修改对应配置中的端口。

### 地图不显示 / 资源 404

- Vite 项目通过 `npm install mars2d` 引入 SDK；ES5 模板通过 `http://mars2d.cn/lib/` 引入 Leaflet 与 Mars2D 类库，需要能访问外网，离线部署请替换为本地类库路径。
- Electron 模板首次运行需下载 Electron 二进制，网络较慢时可按子目录 README 配置镜像。
- uni-app 模板请使用 HBuilderX 打开运行，暂不支持直接 `npm run dev`。

## 相关链接

- Mars2D 官网：<http://mars2d.cn>
- 开发教程：<http://mars2d.cn/docs/>
- API 文档：<http://mars2d.cn/api/>
- Mars2D 开源仓库（当前共 3 个）：
  - [mars2d](https://github.com/marsgis/mars2d)：SDK 主仓库与开源仓库导航
  - [mars2d-example](https://github.com/marsgis/mars2d-example)：功能示例（Vue 3 版）
  - [mars2d-templates](https://github.com/marsgis/mars2d-templates)：本仓库，多技术栈项目模板

## 📄 开源协议 / License

本仓库内的项目代码（各子目录下的 `src/`、配置、示例页面等）基于 **Apache License 2.0** 开源，可自由使用、修改、分发，包括商业用途，详见根目录 [LICENSE](./LICENSE)。

运行时所依赖的 **Mars2D SDK** 是独立授权的产品，与本仓库代码的 Apache-2.0 授权相互独立：

- 免费版 SDK：可正常商用，但**必须保留页面 Logo 和 F12 控制台版权信息**，不得移除或遮挡；
- 商业授权版：可去除 Logo、替换控制台版权信息，需购买授权：<http://mars2d.cn/buy.html>。

通过 npm 安装的 `node_modules/mars2d/` 不属于本仓库开源代码，适用 SDK 自身授权协议。各子项目 README 中有更详细的授权说明。
