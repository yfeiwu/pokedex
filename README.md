# Liquid Pokédex

在线演示：https://yfeiwu.github.io/pokedex/

收录第 1–9 世代共 1025 只宝可梦的全国图鉴。纯静态站点，无框架、无构建，克隆下来就能跑；运行时只读自己的静态文件，不请求任何外部服务。

界面是 Liquid Glass 风格，半透明玻璃层叠加缓慢漂移的背景光斑，默认深色，可切浅色。

## 功能

- 中／英／编号搜索，也能直接搜属性名；属性多选、世代筛选，可切换只看收藏
- 按编号、种族值、名称排序，支持正序与倒序
- 点卡片展开详情：六项种族值、防守端相性（4× / 2× / 1/2× / 1/4× / 0×）、进化链、图鉴描述、叫声
- 两个"随机一只"入口，首屏一个，顶栏一个
- 收藏夹与主题偏好存在 `localStorage`
- `#25` 这类深链直达详情，可一键复制链接，浏览器前进后退正常
- 键盘可完整操作，抽屉打开时主区域设为 `inert`，焦点会收回

## 实现

没有框架。列表、筛选、排序、抽屉、深链、音频播放都在 `assets/app.js` 一个 ES Module 里，样式在 `assets/styles.css`，主题靠 CSS 变量切换，页面本身只有 `index.html`。

不引入框架，是因为状态足够简单：一份 1025 条的内存数组加几个筛选条件，重算视图的成本远低于框架的运行时开销。代价是没有组件复用，DOM 操作得手写，所以卡片模板集中在少数几个函数里，不散落到各处。

数据在构建期抓取，运行时只读静态 JSON。这样首屏不受 PokéAPI 可用性影响，也不需要后端。数据按世代切成 9 个分片、每片最多 128 条，列表只加载 `data/list.json`，详情按需加载对应分片。

立绘用 AVIF，288px 给列表、480px 给详情。音频统一 AAC-LC/M4A，因为 iOS Safari 不支持 Ogg，这是唯一同时覆盖 iOS 与桌面端的单格式方案；同等码率下 Opus 质量更好，但用不上。

## 目录结构

```
pokedex/
├── index.html            # 单页入口
├── server.mjs            # 本地静态服务器（MIME、gzip、缓存头）
├── assets/
│   ├── styles.css        # 样式，主题由 CSS 变量驱动
│   ├── app.js            # 全部交互逻辑
│   ├── img/t/            # 立绘 288px AVIF，1025 张
│   ├── img/f/            # 立绘 480px AVIF，1025 张
│   └── cries/            # 叫声 M4A，1025 条
├── data/
│   ├── list.json         # 列表索引：id / name / en / slug / types / gen / total
│   ├── p/0-8.json        # 详情数据，按世代分片
│   ├── evo.json          # 进化链
│   └── meta.json         # 抓取时间与条目数
└── scripts/
    ├── fetch.mjs         # 抓取并生成 data/*.json
    └── images.mjs        # 官方立绘裁剪、缩放、AVIF 转码
```

## 本地运行

需要 Node 20.11 以上（`server.mjs` 用了 `import.meta.dirname`）。

```bash
npm install
npm run dev      # http://localhost:5173
```

数据、立绘、叫声都已入库，克隆后无需重新抓取。

## 重新生成数据

```bash
npm run fetch    # 从 PokéAPI 抓取，生成 data/*.json
npm run images   # 下载官方立绘并转 AVIF
npm run build    # fetch + images
```

`scripts/images.mjs` 支持断点续跑，中断后再次执行会跳过已完成的文件。

## 资源体积

| 分项 | 体积 |
|---|---|
| 立绘 AVIF（288 + 480 两套，各 1025 张） | 22.6 MB |
| 叫声 M4A（1025 条） | 8.2 MB |
| 数据 JSON | 1.6 MB |
| 样式与脚本 | 118 KB |
| 合计 | 约 32.5 MB |

首屏只预载主视觉那一张立绘，其余图片随卡片进入视口懒加载，音频点击播放时才请求。

## 数据来源

基础数据来自 PokéAPI（`pokeapi.co/api/v2`）：物种、属性、种族值、特性、蛋组、图鉴描述、进化链。立绘取自 pokemon.com 官方美术图，本地裁剪后转码。叫声来自 PokéAPI 的 cries 仓库，转成 AAC-LC。

属性、能力、蛋组、成长速度、颜色、栖息地、地区这些中文标签 PokéAPI 不提供，映射表是手工维护在 `assets/app.js` 里的。

数据截至第 9 世代《朱／紫》DLC，末位是 No.1025 桃歹郎。第 10 世代上线后重跑 `npm run fetch` 即可补齐。

## 部署

GitHub Pages，发布源是 `main` 分支根目录。根目录的 `.nojekyll` 关闭 Jekyll 处理，文件按原样发布；所有引用都是相对路径，放在 `/pokedex/` 子路径下不用改代码。推到 `main` 后通常一分钟内生效，构建状态见仓库 Settings → Pages。

也可以整体拷到 Nginx、对象存储或 CDN，不需要 Node 运行时。

## 已知限制

- iOS 的静音开关会让网页 `<audio>` 静音，这是系统行为，网页绕不过去；要彻底规避得改用 Web Audio API 解码播放
- 进化条件由 `evolution_details` 拼接，道具和地点名还是英文 slug，没有完全中文化
- 只收录默认形态，地区形态、Mega、超极巨等约 326 种没有
- 招式表和特性效果文本没有收录
- 没有账号体系，收藏只存在当前浏览器

## 声明

非商业同人项目。宝可梦相关的名称、图像与音频版权归 Nintendo / Creatures Inc. / GAME FREAK inc. 所有，代码部分供学习参考。
