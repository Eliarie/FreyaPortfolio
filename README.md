# 傅她 · 作品集

一线幼儿教师傅她（Freya）的个人网站：作品、七种力、文章、关于和联系。

网址：https://siyanfu.com

技术：Svelte 4 + Vite 5 + svelte-routing。构建出来是纯静态文件，放在自己的服务器上（和 KinderAtlas 同一台），由 nginx 提供。

## 部署到自己的服务器

用到的文件：

- [`deploy/nginx-siyanfu.com.conf`](deploy/nginx-siyanfu.com.conf)：nginx 配置。所有页面路径都交给前端路由，带哈希的 js/css 长期缓存。
- [`scripts/deploy-on-server.sh`](scripts/deploy-on-server.sh)：在服务器上运行，拉取 `main` 最新代码、检查、构建，再换到 `/var/www/siyanfu.com`。上一版保留在 `/var/www/siyanfu.com.old`，出问题可以换回来。

第一次（在服务器上，需要 Node.js 18 以上和 git）：

```bash
curl -fsSL https://raw.githubusercontent.com/Eliarie/FreyaPortfolio/main/scripts/deploy-on-server.sh | bash
sudo cp ~/FreyaPortfolio/deploy/nginx-siyanfu.com.conf /etc/nginx/sites-available/siyanfu.com
sudo ln -s /etc/nginx/sites-available/siyanfu.com /etc/nginx/sites-enabled/siyanfu.com
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d siyanfu.com
```

以后每次把改动合进 `main`，在服务器上运行一次：

```bash
bash ~/FreyaPortfolio/scripts/deploy-on-server.sh
```

想让 `www.siyanfu.com` 也能打开：先在 DNS 里给 `www` 加一条指向服务器的 A 记录，再把 nginx 配置里的 `server_name` 改成 `siyanfu.com www.siyanfu.com`，然后运行 `sudo certbot --nginx -d siyanfu.com -d www.siyanfu.com`。

页面底部的备案号写在 `src/lib/content.js` 的 `site.icp`。以后换域名，改 `site.url`、`index.html` 里的 `og:url` 和 `og:image`、`public/robots.txt`，再重新生成 `public/sitemap.xml`。

## 本地运行

```bash
npm install
npm run dev      # 开发，http://localhost:3000
npm test         # 内容检查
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

## 标题字体

标题用“得意黑 Smiley Sans”，只保留网站用到的字（`public/fonts/smiley-sans.woff2`，约 120KB）。标题里出现了新字，按 [`scripts/subset-font.py`](scripts/subset-font.py) 开头的说明重新生成；不重新生成也能用，缺的字会用系统黑体显示。
