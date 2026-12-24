# 宝可梦全国图鉴

**简体中文** | [English](../README.md) | [日本語](README.ja.md)

[![在线演示](https://img.shields.io/badge/demo-yfeiwu.github.io%2Fpokedex-3C5A99?style=flat-square)](https://yfeiwu.github.io/pokedex/)
![技术栈](https://img.shields.io/badge/stack-vanilla%20JS%20%C2%B7%20no%20build-6B7A90?style=flat-square)
![数据](https://img.shields.io/badge/data-1025%20Pok%C3%A9mon-D94A3A?style=flat-square)
![许可](https://img.shields.io/badge/license-MIT%20(code%20only)-3DA639?style=flat-square)

宝可梦全国图鉴，覆盖第 1–9 世代（No.001–No.1025），纯静态站点：无框架、无构建产物、无后端。克隆下来即可运行，运行时只读自身静态文件，不请求任何外部服务。

界面为 Liquid Glass 风格——半透明玻璃层叠加缓慢漂移的背景光斑，默认深色，可切浅色。

- 在线演示：https://yfeiwu.github.io/pokedex/
- 部署形态：纯静态文件，任何能托管 HTML 的地方都能放，不需要 Node 运行时

<p align="center">
  <a href="preview-zh-CN.jpg" title="查看原图（1600×758）">
    <img src="preview-zh-CN.jpg" alt="宝可梦全国图鉴首屏：玻璃拟态卡片、皮卡丘详情面板，以及属性与世代筛选条" width="1200">
  </a>
</p>

## 目录

- [功能特性](#功能特性)
- [技术说明](#技术说明)
- [目录结构](#目录结构)
- [本地运行](#本地运行)
- [部署](#部署)
- [数据重建](#数据重建)
- [资源体积](#资源体积)
- [数据来源](#数据来源)
- [已知限制](#已知限制)
- [常见问题](#常见问题)
- [许可与声明](#许可与声明)

## 功能特性

| 能力 | 说明 |
|---|---|
| 搜索 | 支持中文名、英文名、日文名、编号（`25` 或 `#25`）、属性名（中/英/日）的模糊匹配 |
| 筛选 | 属性与世代多选，可叠加「只看收藏」；属性徽章可点击直接筛选 |
| 排序 | 按编号 / 种族值 / 名称，支持正序与倒序 |
| 详情 | 六项种族值（数值条 + 雷达图）、防守端相性（4× / 2× / 1 / 0.5× / 0.25× / 0×）、进化链、图鉴描述、叫声 |
| 随机 | 首屏与顶栏各一个「随机一只」入口 |
| 深链 | `#25` 直达详情，可一键复制链接，浏览器前进后退正常 |
| 本地偏好 | 收藏夹、深浅主题与界面语言存在 `localStorage` |
| 语言切换 | 顶栏按钮循环切换中文、English、日本語（按钮显示下一语言），默认中文并记住选择；切换范围覆盖界面文案、属性与地区标签、详情分区、特性名、图鉴描述及进化条件 |
| 移动端 | 顶栏右侧的语言、主题与收藏收进菜单，点击右上角按钮展开；「随机」保留在顶栏外侧，搜索框在窄屏获得更多空间 |
| 键盘可达 | 抽屉打开时主区域设为 `inert`，焦点自动收回；`Ctrl/⌘ K` 聚焦搜索 |

## 技术说明

### 运行时

一个 `index.html` + 一个 CSS + 一个 ES Module，没有框架和打包器。列表、筛选、排序、抽屉、深链、音频播放都在 `assets/app.js` 里，主题由 CSS 变量切换。

不用框架的理由是状态足够简单：一份 1025 条的内存数组加几个筛选条件，重算视图的成本远低于框架的运行时开销。代价是没有组件复用、DOM 要手写，因此卡片与抽屉模板集中在少数几个函数中，不散落到各处。

### 数据分层

数据在构建期抓取，运行时只读静态 JSON，因此首屏不受 PokéAPI 可用性影响，也不需要后端。

| 文件 | 内容 | 加载时机 |
|---|---|---|
| `data/list.json` | id / name / en / ja / slug / types / gen / total，1025 条 | 首屏 |
| `data/p/0-8.json` | 详情数据，按世代切成 9 片、每片最多 128 条 | 打开详情时按需加载 |
| `data/evo.json` | 进化链，540 条 | 打开详情时 |
| `data/meta.json` | 抓取时间与条目数 | 首屏 |

### 资源格式

- 立绘用 AVIF，两套尺寸：288px（列表）、480px（详情），随卡片进入视口懒加载。
- 叫声统一 AAC-LC / M4A：iOS Safari 不支持 Ogg，这是唯一同时覆盖 iOS 与桌面端的单格式方案。同等码率下 Opus 质量更好，但用不上。
- 字体：中英文界面使用系统字体；日语界面额外加载随仓库自带的 Noto Sans JP 子集（`assets/fonts/NotoSansJP.woff2`，约 549 KB，OFL-1.1），仅日语模式请求。

## 目录结构

```
pokedex/
├── index.html              # 单页入口
├── README.md               # 英文说明（GitHub 默认展示）
├── server.mjs              # 本地预览服务器（MIME、gzip、缓存头），零依赖
├── package.json            # 仅提供 npm 脚本，预览不依赖任何包
├── .nojekyll               # 关闭 GitHub Pages 的 Jekyll 处理
├── LICENSE                 # MIT，仅覆盖代码
├── NOTICE                  # 第三方素材与数据授权说明
├── assets/
│   ├── styles.css          # 样式，主题由 CSS 变量驱动
│   ├── app.js              # 全部交互逻辑
│   ├── fonts/              # 日语字体 Noto Sans JP 子集与 OFL 许可（仅日语界面加载）
│   ├── img/t/              # 立绘 288px AVIF，1025 张
│   ├── img/f/              # 立绘 480px AVIF，1025 张
│   └── cries/              # 叫声 M4A，1025 条
├── data/                   # 运行时读取的 JSON，见上表
├── docs/
│   ├── README.zh-CN.md     # 中文说明（本文件）
│   ├── README.ja.md        # 日文说明
│   ├── preview-en.jpg      # 英文界面 README 首屏预览图（1600×758）
│   ├── preview-zh-CN.jpg   # 中文界面 README 首屏预览图
│   └── preview-ja.jpg      # 日文界面 README 首屏预览图
└── scripts/
    ├── fetch.mjs           # 抓取 PokéAPI，生成 data/*.json
    └── images.mjs          # 下载官方立绘、裁剪、缩放、转 AVIF
```

## 本地运行

### 环境要求

| 用途 | 要求 | 说明 |
|---|---|---|
| 仅预览 | Node.js ≥ 20.11 | `server.mjs` 使用了 `import.meta.dirname`；不需要 `npm install` |
| 重新抓取数据 | Node.js ≥ 22.19 | `scripts/fetch.mjs` 依赖 undici 8 的 `ProxyAgent` |

推荐 Node 22 LTS。数据、立绘、叫声均已入库，**克隆后无需重新抓取**，多数情况下只需要预览。

### 步骤

```bash
git clone https://github.com/yfeiwu/pokedex.git
cd pokedex
npm run dev            # → http://localhost:5173
```

`npm start` 与 `npm run dev` 等价，都指向 `node server.mjs`。仓库零运行时依赖，`npm install` 可以跳过——只有重新生成数据时才需要：

```bash
npm install            # 安装 sharp 与 undici，仅数据重建需要
```

端口与启动方式：

```bash
PORT=8080 npm run dev      # 换端口（PowerShell：$env:PORT=8080; npm run dev）
node server.mjs            # 直接调用，等价且无需 npm
```

### 不要直接双击 index.html

页面用 `fetch()` 读取 `data/*.json`，`file://` 协议下会被 CORS 策略拦截，页面会停在加载态。必须经 HTTP 访问——用 `server.mjs`，或下面部署章节里的任意一种静态服务器。

### 用其他静态服务器预览

| 工具 | 命令 | 注意 |
|---|---|---|
| Node（本仓库） | `node server.mjs` | 推荐；已处理 `.avif`、`.m4a`、`.json` 的 MIME 与 gzip |
| npx serve | `npx serve .` | 一般可用，需确认 `.json` 返回 `application/json` |
| Python | `python -m http.server 5173` | `.avif` / `.m4a` 可能被识别为 `application/octet-stream`，图片通常还能显示，音频可能不播 |
| VS Code Live Server | 右键 `index.html` → Open with Live Server | 会注入刷新脚本，仅适合看样式 |

## 部署

### 通用前提

站点是纯静态文件，部署即「把这些文件放到能被 HTTP 访问的地方」。四条约束：

1. **整目录上传**：`index.html`、`assets/`、`data/` 三者必须保持相对位置；`node_modules/`、`.git/`、`scripts/`、`server.mjs` 可以不上传（保留也无害）。
2. **路径无需改动**：所有引用都是相对路径，放在域名根目录、子目录（如 `/pokedex/`）或任意存储桶路径都能直接跑，不需要配置 base。
3. **不需要 rewrite 规则**：路由走 URL hash（`#25`），不存在前端路由的 404 回退问题。
4. **MIME 必须正确**：ES Module 受严格 MIME 校验，`.js` 必须返回 JavaScript 类型；`.json` 应为 `application/json`；`.avif` → `image/avif`；`.m4a` → `audio/mp4`。

压缩方面，`html/css/js/json/svg` 开 gzip 或 Brotli 收益明显（`styles.css` 70 KB → 约 15 KB）；AVIF 与 M4A 已压缩，不必再压。

### 方式一：GitHub Pages

当前线上站点即用此方式。发布源为 `main` 分支根目录，根目录的 `.nojekyll` 关闭 Jekyll 处理，文件按原样发布。

1. 推送到 `main`。
2. 仓库 Settings → Pages → Build and deployment，选择 `Deploy from a branch`，分支 `main`、目录 `/ (root)`。
3. 通常 1 分钟内生效，构建状态在 Settings → Pages 查看。

额度约束：站点建议 1 GB 以内、每月 100 GB 流量，单次构建 10 分钟内。当前约 35 MB，余量充足。绑定自有域名时，在仓库根目录添加 `CNAME` 文件写入域名。

### 方式二：Nginx

```bash
# 1. 拷贝静态文件（不需要 Node 运行时）
rsync -av --exclude node_modules --exclude .git --exclude scripts \
  ./ user@server:/var/www/pokedex/
```

```nginx
# /etc/nginx/conf.d/pokedex.conf
server {
    listen 80;
    server_name pokedex.example.com;
    root /var/www/pokedex;
    index index.html;

    charset utf-8;

    gzip on;
    gzip_comp_level 6;
    gzip_min_length 1024;
    gzip_vary on;
    gzip_types text/css text/javascript application/javascript application/json image/svg+xml;

    # 入口页不缓存，改版即时生效
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    # 脚本与样式在 HTML 中以 ?v= 递增版本号，可放心长缓存
    location ~* \.(css|js)$ {
        add_header Cache-Control "public, max-age=604800";
    }

    # 图片、音频与字体文件名不含版本号，长缓存后更新内容需改名或刷 CDN
    location ~* \.(avif|m4a|png|webp|svg|woff2)$ {
        add_header Cache-Control "public, max-age=2592000";
        add_header Accept-Ranges bytes;
    }

    location ~* \.json$ {
        add_header Cache-Control "public, max-age=3600";
    }

    location / {
        try_files $uri $uri/ =404;
    }
}
```

补 MIME（若 `mime.types` 中缺失，较新版本通常已包含这两项）：

```nginx
# /etc/nginx/mime.types 中确认或追加
image/avif  avif;
audio/mp4   m4a;
```

```bash
nginx -t && systemctl reload nginx
```

部署到子路径（如 `https://example.com/pokedex/`）时，把目录放到对应位置，并将 `location /` 换成：

```nginx
location /pokedex/ {
    alias /var/www/pokedex/;
    try_files $uri $uri/ =404;
}
```

### 方式三：对象存储静态网站托管

阿里云 OSS、腾讯云 COS、AWS S3 等均可，无需任何服务端代码。

| 步骤 | 关键设置 |
|---|---|
| 1. 建 Bucket | 地域就近；读写权限设为「公共读」（S3 需关闭 Block Public Access 并配置公开读策略） |
| 2. 上传 | 上传 `index.html`、`assets/`、`data/`，**保留目录层级**；可用 ossutil / coscmd / aws s3 sync 批量同步 |
| 3. 静态托管 | 开启「静态网站托管」，默认首页设为 `index.html`；错误文档可不配（hash 路由无回退需求） |
| 4. 修正 MIME | 控制台按扩展名推断常漏 `.avif`、`.m4a`，需批量改为 `image/avif`、`audio/mp4`；`.js` 确认为 `application/javascript` |
| 5. 关闭强制下载 | 不要给对象加 `Content-Disposition: attachment`，否则音频变成下载而非播放 |
| 6. 放行 Range | 确认支持 `Range` 请求，音频拖动进度依赖它 |
| 7. 绑定域名 | 绑定自定义域名并配 HTTPS；国内地域的 Bucket 绑定域名需域名已备案 |

对象存储批量同步示例（S3，其他厂商命令等价）：

```bash
aws s3 sync . s3://my-bucket/pokedex/ \
  --exclude "node_modules/*" --exclude ".git/*" --exclude "scripts/*" \
  --exclude "*.md" --exclude "server.mjs" --exclude "package*.json" \
  --cache-control "public, max-age=3600"
```

### 方式四：CDN

CDN 是加速层，回源目标为上面任一方式（对象存储域名、Nginx 源站或 GitHub Pages）。需要打开的配置：

| 配置项 | 建议值 | 原因 |
|---|---|---|
| 压缩 | 开启 Brotli + Gzip，类型含 `text/css`、`javascript`、`json`、`svg` | 文本资源体积可降 70% 以上 |
| 回源 Host | 与证书域名一致的源站 Host | 避免源站返回 403 或证书不匹配 |
| Range 透传 | 开启 | 音频 Seek 与分段加载 |
| 缓存规则 | 见下表 | 版本化资源长缓存，入口短缓存 |
| HTTPS | 全站强制跳转 | 页面无混合内容依赖，可直接全站 HTTPS |

### 缓存策略建议

| 路径 | Cache-Control | 压缩 | 备注 |
|---|---|---|---|
| `/index.html` | `no-cache` | gzip/br | 改版即时生效 |
| `/assets/*.css`、`/assets/app.js` | `public, max-age=604800` | gzip/br | HTML 中以 `?v=` 递增版本号，可更长 |
| `/assets/img/**`、`/assets/cries/**` | `public, max-age=2592000` | 不压缩 | 文件名不含版本号，内容更新需改名或刷 CDN |
| `/assets/fonts/**` | `public, max-age=2592000` | 不压缩 | woff2 已压缩；仅在日语界面按需加载，URL 带 `?v=` 便于更新 |
| `/data/*.json` | `public, max-age=3600` | gzip/br | 数据更新后 1 小时内生效 |

## 数据重建

仅在需要更新数据时执行：PokéAPI 数据修订、第 10 世代补齐、立绘重制。

```bash
npm install        # 首次需要，安装 sharp 与 undici
npm run fetch      # 从 PokéAPI 抓取，生成 data/*.json
npm run images     # 下载官方立绘，裁剪后转双尺寸 AVIF
npm run build      # 等价于 fetch + images
```

网络与代理：两个脚本默认走 `http://127.0.0.1:7890`（本机开发习惯）。直连或换代理：

```bash
POKEDEX_PROXY=off npm run fetch                       # 直连
POKEDEX_PROXY=http://127.0.0.1:1080 npm run fetch     # 指定代理
```

其他行为：

- 抓取结果缓存在仓库上一级的 `.pokedex-cache/`，重复执行只补缺失项；删除该目录即强制重抓。
- `scripts/images.mjs` 支持断点续跑，中断后再次执行会跳过已有文件。
- 叫声 `assets/cries/*.m4a` 的转码不在 npm 脚本内：`fetch.mjs` 只记录 PokéAPI 的 cry 地址，批量转 AAC-LC 需本地 ffmpeg 手工处理，示例：

  ```bash
  ffmpeg -i in.ogg -c:a aac -b:a 64k -movflags +faststart assets/cries/25.m4a
  ```

## 资源体积

| 分项 | 体积 |
|---|---|
| 立绘 AVIF（288px + 480px 各 1025 张） | 23.7 MB |
| 叫声 M4A（1025 条） | 8.6 MB |
| 数据 JSON | 1.8 MB |
| `index.html` + `styles.css` + `app.js` | 158 KB |
| 日语字体子集 `assets/fonts/`（woff2 + OFL 许可） | 553 KB |
| 合计（不含 `.git`） | 约 35 MB |

首屏只预载主视觉那一张立绘，其余随卡片进入视口懒加载；音频在点击播放时才请求。

## 数据来源

基础数据来自 [PokéAPI](https://pokeapi.co)（`pokeapi.co/api/v2`）：物种、属性、种族值、特性、蛋组、图鉴描述、进化链。立绘取自 pokemon.com 官方美术图（`assets.pokemon.com`），本地裁剪后转码。叫声来自 PokéAPI 的 cries 仓库，转成 AAC-LC。

上游数据的所有权不因接口开放而转移：PokéAPI 是社区维护的公开接口，其内容仍属宝可梦系列权利人，详见 [NOTICE](../NOTICE)。

界面使用的属性、种族值、蛋组、成长速度、颜色、栖息地、地区等标签统一维护在 `assets/app.js` 的三语映射表中；物种名、分类、图鉴描述与特性名在 `data/` 中已同时保存中文、英文、日文三套字段。

数据截至第 9 世代《朱／紫》DLC，末位为 No.1025 桃歹郎；抓取时间见 `data/meta.json`。第 10 世代上线后重跑 `npm run fetch` 即可补齐。

## 已知限制

- iOS 的静音开关会让网页 `<audio>` 静音，属系统行为；要彻底规避需改用 Web Audio API 解码播放
- 进化条件由 `evolution_details` 拼接：中、日文模式下未收录的道具、招式与地点名回退为英文（按 slug 首字母大写）；英文模式下名称同样由 slug 生成
- 英文特性名由 PokéAPI 的 slug 首字母大写生成（如 `lightning-rod` → `Lightning Rod`），未单独抓取官方英文名列表；中文、日文特性名来自 PokéAPI 的本地化名称
- No.909、922、944、997 这 4 只宝可梦在 PokéAPI 中暂无日语图鉴描述，日文界面会回退显示英文原文并标注「EN · 日本語訳なし」
- 只收录默认形态，地区形态、Mega、超极巨等约 326 种未收录
- 招式表与特性效果文本未收录
- 无账号体系，收藏仅存在当前浏览器

## 常见问题

| 现象 | 原因与处理 |
|---|---|
| 页面停在加载态、控制台报 CORS | 用了 `file://` 直接打开，改用 HTTP 访问 |
| `npm run dev` 启动失败 | Node 版本低于 20.11，`node -v` 确认 |
| `npm install` 报 `EBADENGINE` | undici 8 要求 Node ≥ 22.19；升级 Node，或直接跳过安装（仅预览时不需要） |
| 卡片无图、图片 404 | `assets/img/` 未完整上传，或上传时丢失目录层级 |
| 图片能显示但声音不播 | `.m4a` 的 Content-Type 不是 `audio/mp4`，或对象被加了 `Content-Disposition: attachment` |
| 音频无法拖动进度 | 源站或 CDN 未放行 `Range` 请求 |
| 子路径部署后 404 | `data/`、`assets/` 未与 `index.html` 保持同级；代码使用相对路径，位置一致即可 |
| 改版后仍看到旧样式 | `index.html` 被缓存，或 CDN 未刷新；见缓存策略表 |

## 许可与声明

代码与素材分开授权，边界如下：

| 范围 | 内容 | 授权 |
|---|---|---|
| 代码 | `index.html`、`assets/styles.css`、`assets/app.js`、`server.mjs`、`scripts/**` | MIT，见 [LICENSE](../LICENSE) |
| 素材 | `assets/img/**`、`assets/cries/**` | 不适用 MIT，版权归权利人，见 [NOTICE](../NOTICE) |
| 数据 | `data/**`（含由上游整理的 JSON） | 不适用 MIT，同素材处理，见 [NOTICE](../NOTICE) |

MIT 允许自由使用、修改、再分发代码，只需保留版权声明与许可全文；但**不能**把立绘、叫声、图鉴数据当作 MIT 内容再分发。

仓库不含第三方运行时代码，因此在 MIT 之外无需附带其他开源许可；构建期依赖 sharp（Apache-2.0）与 undici（MIT）不随仓库分发，明细见 [NOTICE](../NOTICE#第三方代码)。

各源文件（`index.html`、`assets/styles.css`、`assets/app.js`、`server.mjs`、`scripts/*.mjs`）首部均带 `SPDX-License-Identifier: MIT` 与版权行，便于机器识别与二次分发时保留声明。

本项目为非商业同人作品，仅供学习与个人浏览。宝可梦相关的名称、图像、音频与文本版权归 Nintendo / Creatures Inc. / GAME FREAK inc. 所有；Pokémon、宝可梦及角色名为其商标或注册商标，本项目与 Nintendo、Creatures Inc.、GAME FREAK inc.、The Pokémon Company 无隶属、赞助或授权关系。权利人提出异议时会移除相关素材。
