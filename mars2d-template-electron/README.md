<p align="center">
<img src="http://mars2d.cn/logo.png" width="300px" />
</p>

<p align="center">基于Vue3.x + Vite8 + Electron 技术栈的 Mars2D🌎CS桌面程序项目模板</p>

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

Mars2D 平台基于 `Vue3.x`、`Vite` 和 `Electron` 的最简的 CS 应用项目模版，可以使用该模板建立自己的 CS 桌面版二维地图程序。

> 本模板已收录于 [mars2d-templates](../README.md) 仓库的 `mars2d-template-electron/` 目录，下文命令均在该目录内执行；也可以只拷贝该目录，作为独立项目使用。

## 如何安装

> 请确保您的 Node 版本大于等于 20.19。

```bash
# 安装依赖（npm 或 yarn 均可）
npm install

# 启动开发环境：渲染进程默认监听 9080 端口，端口被占用时自动顺延
npm run dev

# 打包：Windows 生成 NSIS 安装包，产物在 build/ 目录
npm run build
```

> Electron 下载慢时，可在用户级 `.npmrc` 中配置镜像：
> `electron_mirror=https://cdn.npmmirror.com/binaries/electron/`、
> `electron_builder_binaries_mirror=https://npmmirror.com/mirrors/electron-builder-binaries/`、
> `registry=https://registry.npmmirror.com/`。
>
> 打包前请按项目需要修改 `build.json` 中的 `productName`、`appId`、`publish` 等配置。

## 常见问题

### npm 安装时 electron 总是超时

删除 package.json 中 electron 包，通过 npm install 安装成功后，再恢复 electron 包，通过 cnpm install 安装完成。




## 参考了仓库
- [electron-vite-template](https://gitee.com/Zh-Sky/electron-vite-template)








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
