# 傅她 · 作品集

一线幼儿教师傅她（Freya）的个人网站：作品、七种力、文章、关于和联系。

网址：https://siyanfu.com

技术：Svelte 4 + Vite 5 + svelte-routing，部署在 Vercel（`vercel.json` 把所有路径交给前端路由，并把 www.siyanfu.com 永久跳转到 siyanfu.com）。

## 绑定域名 siyanfu.com

代码里已经写好了规范网址、分享卡片、`sitemap.xml` 和 `robots.txt`。域名本身要在两处设置：

1. Vercel 项目 → Settings → Domains，添加 `siyanfu.com` 和 `www.siyanfu.com`。
2. 到域名注册商的 DNS 设置里，按 Vercel 页面给出的值添加记录（通常是根域名 `@` 的 A 记录，和 `www` 的 CNAME 记录）。如果根域名原来指向自己的服务器，要改成 Vercel 给的值。`kinderatlas` 等子域名的记录不要动。

生效后 Vercel 会自动签发 HTTPS 证书。以后换域名，改 `src/lib/content.js` 里的 `site.url`、`index.html` 里的 `og:url` 和 `og:image`、`public/robots.txt`，再重新生成 `public/sitemap.xml`。

## 本地运行

```bash
npm install
npm run dev      # 开发，http://localhost:3000
npm test         # 内容与交互逻辑测试
npm run build    # 生成 dist/
```

## 改内容只改一个文件

所有文字都在 [`src/lib/content.js`](src/lib/content.js)：

| 想改什么 | 改哪里 |
|---|---|
| 名字、简介、邮箱、公众号 | `profile` |
| 首页和关于页的工作循环 | `loop` |
| 作品页的工具与项目 | `projects` |
| 作品页的研究与课程实践 | `studies` |
| 文章列表（按日期从新到旧） | `essays`、`essayTags` |
| 七种力的详情页 | `competencies` |

`npm test` 会检查：项目、文章、图片和 PDF 的引用是否都存在，文章是否按日期排好，灯泡页上的七个入口是否都有详情页。

图片、PDF、视频放在 `public/assets/`，在内容里用 `/assets/文件名` 引用。照片建议先压到 1600px 以内再放进来。

## 页面与地址

| 地址 | 页面 | 文件 |
|---|---|---|
| `/` | 首页：探索场（看 / 给 / 带）+ 简介、正在做、七种力、最近文章 | `src/routes/Home.svelte` |
| `/work`（旧地址 `/portfolio_sum`） | 作品 | `src/routes/Work.svelte` |
| `/PreEduCoreCompetition` | 七种力：灯泡模型 | `src/routes/PreEduCoreCompetition.svelte` |
| `/practice/:slug` | 每一种力的详情 | `src/routes/Competency.svelte` |
| `/writing`（旧地址 `/insight`） | 文章 | `src/routes/Writing.svelte` |
| `/about` | 关于 | `src/routes/About.svelte` |
| `/contact`（旧地址 `/contect`） | 联系 | `src/routes/Contact.svelte` |

公共部分在 `src/lib/components/`：导航 `SiteHeader`、页脚 `SiteFooter`、项目卡片 `ProjectCard`、文章列表 `EssayList`、工作循环 `Loop`。全站颜色、字体和间距在 `src/app.css`。

`reactFig/` 是一个独立的 React 小实验，不参与本站构建。
