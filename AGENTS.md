# 项目说明（给 Codex 的约定）

静态个人作品集网站。纯 HTML + CSS，**没有构建步骤**，直接双击 `index.html` 就能看，也可以直接托管到 GitHub Pages。

## 文件结构（必须严格遵守，不要改名、不要合并）

```
index.html          首页与个人简介摘要
about.html          个人介绍与学习经历
projects.html       项目作品与说明
contact.html        公开邮箱与 GitHub 链接
assets/style.css    四页共用样式
assets/img/         图片资源（需要时新建）
README.md
AGENTS.md
```

## 硬性规则

1. **这是四个独立的 HTML 文件，不是一个页面里的四个区块。** 每页都要有完整的 `<!DOCTYPE html>`、`<html>`、`<head>`、`<body>`。
2. **每一页都能到达其他三页。** 每页顶部放同一套导航；`index.html` 用 `href="index.html"`，不要用 `href="/"`（GitHub Pages 项目站点会部署在子路径下）。
3. 所有页面通过 `<link rel="stylesheet" href="assets/style.css">` 引用同一份样式，不要内联大段 CSS，也不要每页复制一份。
4. **纯静态**：不引入 React/Vue/构建工具/npm，不依赖任何外网 CDN（字体、图标都本地化或用系统字体）。
5. 中文内容，`<html lang="zh-CN">`，UTF-8，`<meta name="viewport" content="width=device-width, initial-scale=1">`。
6. 移动端可用：至少一个 `@media` 断点，导航在窄屏要能正常换行或折叠。
7. 可访问性：语义化标签（`<header> <nav> <main> <section> <footer>`）、`<img>` 必须有 `alt`、键盘焦点可见。
8. 所有内部链接用**相对路径**，不要以 `/` 开头。

## 风格

简洁、克制、留白多。不要花哨动画，不要渐变堆叠。一个主色 + 中性灰阶即可。

## 待填的个人信息

（等用户提供后替换页面里的占位文字）

- 姓名：
- 一句话简介：
- 学习经历：
- 项目列表：
- 邮箱：
- GitHub 链接：
