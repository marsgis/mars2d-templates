 <p align="center">
<img src="http://mars2d.cn/logo.png" width="300px" />
</p>

<p align="center">基于传统JS技术栈的 Mars2D🌎最简项目模板</p>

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
 


> 本模板已收录于 [mars2d-templates](../README.md) 仓库的 `mars2d-template-es5/` 目录，下文命令均在该目录内执行；也可以只拷贝该目录，作为独立项目使用。

## 运行站点

本模板是纯静态页面，无需构建，有两种运行方式：

1. 在任意开发编辑器（如 vscode 等）或 http 服务器（如 nginx、tomcat、IIS 等）下直接运行浏览 `index.html`；
2. 使用内置的静态服务器（需要 Node.js 18+）：

```bash
npm install
npm run serve    # http://localhost:8081
```

> 页面通过 `http://mars2d.cn/lib/` 引入 Leaflet 与 Mars2D 类库，需要能访问外网；离线部署时请替换为本地类库路径。

### 运行效果

[在线体验](http://marsgis.gitee.io/mars2d-es5-template)
 

## 压缩及混淆
 如果需要编译、对整站压缩及混淆，请参考：[https://github.com/muyao1987/web-dist](https://github.com/muyao1987/web-dist)

 


## Mars2D 是什么 
  `Mars2D平台` 是一款免费的二维地图客户端开发平台，基于[Leaflet](http://leafletjs.com/)优化提升与B/S架构设计，支持多行业扩展的轻量级高效能GIS开发平台，提供了全新的大数据可视化、实时流数据可视化功能，通过本平台可快速实现浏览器和移动端上美观、流畅的地图呈现与空间分析，完成平台在不同行业的灵活应用。


### 相关网站 
- Mars2D官网：[http://mars2d.cn](http://mars2d.cn)  

- Mars2D开源项目列表：[https://github.com/marsgis/mars2d](https://github.com/marsgis/mars2d)



## 📄 开源协议 / License

### 1. 本项目授权
本仓库项目源代码基于 **Apache License 2.0** 完全开源（见根目录 `LICENSE`），
在遵守协议的前提下，可自由使用、修改、分发和再授权，**包括用于商业目的**。

### 2. Mars2D SDK 为独立授权
各模板运行时依赖的 **Mars2D SDK 核心类库**（`mars2d`，通过 `npm install mars2d`安装或 CDN 引入）是独立授权的产品，不属于本项目开源代码：
- 免费版：可正常商用，但**必须保留**页面 Logo 和 F12 控制台版权信息，不得移除或遮挡；
- 商业授权版：可去除 Logo、将版权信息替换为贵单位名称，并提供盖章授权文件。如有需要请购买 Mars2D SDK 商业授权 👉 <http://mars2d.cn/buy.html>
