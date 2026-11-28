<p align="center">
  <img src="//mars2d.cn/logo.png" width="300px" />
</p>

<p align="center">Mars2D multi-stack project templates (Vanilla JS / Vue / React / Angular / Electron / uni-app)</p>

<p align="center">
  <a target="_black" href="https://github.com/marsgis/mars2d">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/marsgis/mars2d?style=flat&logo=github" />
  </a>
  <a target="_black" href="https://www.npmjs.com/package/mars2d">
    <img alt="Npm version" src="https://img.shields.io/npm/v/mars2d.svg?style=flat&logo=npm&label=version" />
  </a>
  <a target="_black" href="./LICENSE">
    <img alt="License" src="https://img.shields.io/badge/license-Apache--2.0-blue" />
  </a>
</p>

[**中文**](./README.md) | [**English**](./README_EN.md)

## Overview

This repository collects the official [Mars2D](http://mars2d.cn) project templates for different front-end stacks. They all share the same Mars2D SDK features and differ only in framework and project layout.

Two kinds of directories are included:

- **`mars2d-project-*`** — full-featured base projects (widget architecture, common map tools and demo pages). Good starting points for real applications.
- **`mars2d-template-*`** — minimal templates with a single 2D map page and the smallest possible project configuration. Good for evaluating a stack or integrating Mars2D into an existing project.

## Projects

| Directory | Stack | Description | Dev command | URL |
| --- | --- | --- | --- | --- |
| [mars2d-project-es5](./mars2d-project-es5/README.md) | Vanilla JS + gulp | Full base project (ES5 build) | `npm run serve` | <http://localhost:8080> |
| [mars2d-project-vue](./mars2d-project-vue/README.md) | Vue 3 + TypeScript + Vite 8 | Full base project | `npm run dev` | <http://localhost:2002> |
| [mars2d-template-angular](./mars2d-template-angular/README.md) | Angular 22 | Minimal template | `npm run serve` | <http://localhost:3003> |
| [mars2d-template-electron](./mars2d-template-electron/README.md) | Vue 3 + Electron 45 | Desktop (CS) template | `npm run dev` | <http://localhost:9080> (renderer) |
| [mars2d-template-es5](./mars2d-template-es5/README.md) | Vanilla JS (static) | Minimal template, no build step | `npm run serve` | <http://localhost:8081> |
| [mars2d-template-react](./mars2d-template-react/README.md) | React 19 + Vite 8 | Minimal template | `npm run dev` | <http://localhost:3001> |
| [mars2d-template-uni-app](./mars2d-template-uni-app/README.md) | uni-app | Mobile template (HBuilderX) | Run in HBuilderX | HBuilderX preview |
| [mars2d-template-vue](./mars2d-template-vue/README.md) | Vue 3 + Vite 8 | Minimal template | `npm run dev` | <http://localhost:3000> |

Ports are fixed per project so several templates can run at the same time. Change the port in `vite.config.ts`, `angular.json` or the start command if it is already in use.

## Quick start

Requirements: **Node.js ^22.22.3, ^24.15.0 or >=26.0.0** (required by Angular 22; Node 24 LTS recommended. Vite 8 projects need 20.19+, ES5 projects 18+), npm 10+, and a modern browser.

Get the code:

```bash
git clone https://github.com/marsgis/mars2d-templates.git
cd mars2d-templates
```

In mainland China you can use the Gitee mirror:

```bash
git clone https://gitee.com/marsgis/mars2d-templates.git
cd mars2d-templates
```

Then run any project:

```bash
cd mars2d-template-vue
npm install
npm run dev
```

Then open <http://localhost:3000>.

Build a production bundle:

```bash
npm run build      # output: dist/
npm run preview    # preview the build locally (Vite projects)
```

The ES5 project uses `npm run build` (gulp) and outputs `dist/`; the Angular template outputs `dist/mars2d-angular-template/`; the Electron template outputs `dist/electron/` plus an installer under `build/`.

## Repository layout

```text
mars2d-templates/
├── LICENSE
├── README.md
├── README_EN.md
├── .gitignore
├── mars2d-project-es5/
├── mars2d-project-vue/
├── mars2d-template-angular/
├── mars2d-template-electron/
├── mars2d-template-es5/
├── mars2d-template-react/
├── mars2d-template-uni-app/
└── mars2d-template-vue/
```

Each sub-directory is a standalone project with its own `package.json`, configuration and README. A sub-project's `.gitignore` only covers its own special artifacts; shared rules live in the root `.gitignore`.

## FAQ

- **Blank map / 404 on SDK assets** — Vite projects install Mars2D from npm; the ES5 template loads Leaflet and Mars2D from `http://mars2d.cn/lib/` and needs network access.
- **Port already in use** — run `npm run dev -- --port 3010`, or edit the port in the project's config.
- **Electron** — the first run downloads the Electron binary; configure a mirror if it is slow (see the project README).
- **uni-app** — open the directory with HBuilderX; there is no CLI dev script.

## Links

- Mars2D website: <http://mars2d.cn>
- Documentation: <http://mars2d.cn/docs/>
- API reference: <http://mars2d.cn/api/>
- Mars2D open-source repositories (three in total):
  - [mars2d](https://github.com/marsgis/mars2d): SDK repository and open-source navigation
  - [mars2d-example](https://github.com/marsgis/mars2d-example): feature examples (Vue 3)
  - [mars2d-templates](https://github.com/marsgis/mars2d-templates): this repository, project templates for multiple stacks

## License

Project code in this repository (everything under the sub-directories such as `src/`, configs and demo pages) is licensed under the **Apache License 2.0**; see [LICENSE](./LICENSE).

The **Mars2D SDK** used at runtime is licensed separately:

- Free edition: free for commercial use, but the page logo and the F12 console copyright notice must be kept.
- Commercial edition: removes the logo and lets you replace the console notice; purchase at <http://mars2d.cn/buy.html>.

SDK files installed through npm (`node_modules/mars2d/`) are not part of this repository's open-source code and are governed by the SDK license. See each sub-project's README for details.
