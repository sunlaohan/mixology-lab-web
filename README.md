# 调酒实验室 · Mixology Lab

[中文](#中文) · [English](#english)

## 中文

调酒实验室微信小程序的中英文静态网站。网站介绍配方搜索、分步制作和品鉴室，提供调酒手记、微信扫码体验、帮助与反馈，以及服务协议和隐私政策。中文首页位于 `/`，英文首页位于 `/en`。

### 本地运行

使用 Node.js 和 npm（已在 Node.js 20.20.0 上验证）。构建只使用 Node.js 内置模块。

```sh
npm run dev
```

命令会先构建网站，再于 [127.0.0.1:4187](http://127.0.0.1:4187) 启动本地服务。修改内容后，运行 `npm run build` 并刷新页面。需要换端口时，可运行 `npm run dev -- --port 4188`。

### 构建与预览

```sh
npm run build
npm run preview
```

构建会将中英文页面和静态资源输出到 `dist/`。预览命令用同一默认端口提供已有的构建产物。

### 项目结构

- [src/content.mjs](src/content.mjs) 存放中英文界面和页面文案。
- [src/journal.mjs](src/journal.mjs) 存放双语调酒手记。
- [src/render.mjs](src/render.mjs) 定义页面路由与 HTML 模板。
- [public/](public/) 存放样式、浏览器端脚本、图片和字体。
- [scripts/](scripts/) 存放静态构建脚本和本地预览服务。

## English

This is the bilingual static website for the Mixology Lab WeChat mini program. It introduces recipe search, guided mixing, and the community, and includes mixing guides, a QR code to try the mini program, support information, and legal pages. The Chinese homepage is at `/`, and the English homepage is at `/en`.

### Run locally

Use Node.js and npm. The project has been verified with Node.js 20.20.0 and builds using only Node.js built-in modules.

```sh
npm run dev
```

This builds the site and serves it at [127.0.0.1:4187](http://127.0.0.1:4187). After making changes, run `npm run build` again and refresh the page. To use a different port, run `npm run dev -- --port 4188`.

### Build and preview

```sh
npm run build
npm run preview
```

The build writes both language versions and their static assets to `dist/`. The preview command serves the existing build on the same default port.

### Project structure

- [src/content.mjs](src/content.mjs) contains Chinese and English interface and page copy.
- [src/journal.mjs](src/journal.mjs) contains the bilingual mixing guides.
- [src/render.mjs](src/render.mjs) defines page routes and HTML templates.
- [public/](public/) holds styles, browser scripts, images, and fonts.
- [scripts/](scripts/) contains the static build script and local preview server.
