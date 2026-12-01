# my-website

个人作品集网站，纯 HTML + CSS + 少量原生 JavaScript，无构建步骤，四个独立页面共用一份样式。

## 页面

| 文件 | 内容 |
| --- | --- |
| `index.html` | 首页与个人简介摘要 |
| `about.html` | 个人介绍与学习经历 |
| `projects.html` | 项目作品与说明 |
| `contact.html` | 公开 B 站与 GitHub 链接 |
| `404.html` | 自定义 404 页面（GitHub Pages 会自动使用） |
| `assets/style.css` | 四页共用样式 |
| `assets/transition.js` | 页面进入的故障转场 |
| `assets/projects.js` | 项目页的卡片切换与深链接定位 |

## 本地预览

直接双击 `index.html`。或者在 PowerShell 里：

```powershell
cd "C:\Users\j'h'q\source\repos\my-website"
codex
```

## 部署到 GitHub Pages

1. 在 GitHub 上新建仓库（建议名字就叫 `my-website`，**不要**勾选自动生成 README）。
2. 本地关联并推送：

```powershell
git config user.name  "你的名字"
git config user.email "你的GitHub邮箱"
git add .
git commit -m "init: 四页静态个人网站"
git branch -M main
git remote add origin https://github.com/<你的用户名>/my-website.git
git push -u origin main
```

3. 仓库页面 → **Settings → Pages** → Source 选 `Deploy from a branch`，Branch 选 `main` + `/ (root)` → Save。
4. 等 1～2 分钟，访问 `https://<你的用户名>.github.io/my-website/`。

## 注意

- 站点部署在子路径 `/my-website/` 下，所以内部链接**必须用相对路径**（`about.html`，不能写成 `/about.html`）。
- 邮箱等公开信息写在页面上就是真的公开，别放手机号。
