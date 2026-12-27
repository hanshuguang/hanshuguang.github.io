# Shuguang Han — Academic Homepage

纯静态个人学术主页，无框架、无构建步骤、无第三方依赖，可直接部署到 GitHub Pages。

内容取自 <https://sites.google.com/view/hanshuguang/home>。

## 目录结构

所有文件平铺在仓库根目录，没有子目录，网页拖拽上传时全选即可。

```
.
├── index.html      # 页面全部内容（Bio / Work & Intern / 41 篇论文 / Service）
├── style.css       # 学术风排版：衬线正文、深色模式自适应、打印样式、响应式
├── main.js         # 渐进增强：按 venue / 年份筛选 + 关键词搜索（禁用 JS 也能完整阅读）
├── favicon.svg
├── photo.jpg       # 头像（640×640，约 50 KB，由 shuguang.JPG 裁剪压缩而来）
├── alibaba.svg     # Work & Intern 用到的公司官方矢量 Logo（本地文件，无外链请求）
├── google.svg
├── yahoo.svg
├── baidu.svg
├── .nojekyll       # 关闭 GitHub Pages 的 Jekyll 处理
├── .gitignore
└── README.md
```

## 本地预览

```bash
cd homepage
python3 -m http.server 8080
# 打开 http://localhost:8080
```

直接双击 `index.html` 也能看（`file://` 下样式与脚本均正常）。

## 部署到 GitHub Pages

### 方式 A：用户站（推荐，地址最干净）

仓库名必须等于 `你的用户名.github.io`， Pages 根路径即主页。

```bash
cd homepage
git init
git add .
git commit -m "Academic homepage"
git branch -M main
git remote add origin git@github.com:<你的用户名>/<你的用户名>.github.io.git
git push -u origin main
```

访问 `https://<你的用户名>.github.io/`。

### 方式 B：项目站（仓库名任意）

```bash
git init && git add . && git commit -m "Academic homepage" && git branch -M main
git remote add origin git@github.com:<你的用户名>/homepage.git
git push -u origin main
```

然后在仓库 **Settings → Pages** 里把 *Source* 选成 `Deploy from a branch`、
*Branch* 选 `main` / `/(root)`，保存。访问 `https://<你的用户名>.github.io/homepage/`。

### 自定义域名（可选）

1. 域名 DNS 加 `A` 记录指向 GitHub Pages 的 IP（或 `CNAME` 指向 `<用户名>.github.io`）；
2. 仓库根目录新建 `CNAME` 文件，内容为一行域名，例如 `han.shuguang.dev`；
3. 在 **Settings → Pages** 里填入同名域名，可勾选 *Enforce HTTPS*。

## 常见维护

- **加一篇论文**：复制 `index.html` 里任意一个 `<li class="pub" ...>` 块，改
  `data-venue`（用于筛选，取值见上方按钮）、`data-year`、编号、标题链接、作者（自己用 `<b>` 包住）、
  venue 与外链即可；记得同步把上文「41 selected publications」的数字改掉。
- **筛选项排序**：venue 筛选项按论文数降序排列（`All` 固定首位、`Other` 固定末尾，同篇数保持原有相对顺序）。
  `main.js` 加载时会自动重排，`index.html` 里的静态顺序也已同步，因此禁用 JS 时观感一致；
  新增论文后建议把静态顺序一并调整。
- **换头像**：直接覆盖根目录的 `photo.jpg` 即可，正方形、建议 640×640（页面显示 136px，
  640px 足够 3× 高清屏）。当前头像取自 `shuguang.JPG`（2528×3792 原片）：以人脸为中心
  裁成 1400×1400（眼睛落在成图高度 40% 处，含头顶余量与肩部），再缩到 640×640、JPEG 质量 86。
  原片体积 4 MB 且含相机 EXIF，已列入 `.gitignore`，不随站点发布。
  页面对应结构如下，照片四周内缩 4px 以露出 `.portrait` 的内环：

  ```html
  <div class="portrait">
    <img src="photo.jpg" alt="Shuguang Han" width="640" height="640">
  </div>
  ```

- **配色**：全部集中在 `style.css` 顶部的 `:root` 变量（含深色模式一套）。
- **奖项高亮**：`.award` 默认金色，用于 Oral 等收录标记；重要的奖项与榜单名次再加一个
  `is-prize` 类（即 `<span class="award is-prize">`），渲染为红色字 + 淡红底。深浅两套模式
  各有一组 `--prize` / `--prize-bg` 变量，正文对比度均 ≥ 6:1。
- **公司 Logo**：根目录下的 `alibaba.svg` / `google.svg` / `yahoo.svg` / `baidu.svg` 是官方矢量标志，
  取自 Wikimedia 上对应的公司条目文件，已存为本地文件，页面不产生任何第三方请求。
  想换版本直接覆盖同名 `.svg` 即可；新增一家公司就在 `index.html` 的 `.timeline` 里复制一个
  `<li>`，把 `.org-logo` 的 `src` 指向新文件。Logo 统一放在白色底板上（`.logo-box`），
  因此深色模式下也不会糊掉；`max-height` 控制视觉高度，宽度按比例自适应，不会变形。
  这些标志是各公司的商标，版权归原公司所有，此处仅用于标识任职经历。
- **打印 / 导出 PDF**：浏览器直接 ⌘P，筛选按钮等交互元素会自动隐藏。
