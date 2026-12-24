# Pokémon National Pokédex

**English** | [简体中文](docs/README.zh-CN.md) | [日本語](docs/README.ja.md)

[![Live demo](https://img.shields.io/badge/demo-yfeiwu.github.io%2Fpokedex-3C5A99?style=flat-square)](https://yfeiwu.github.io/pokedex/)
![Stack](https://img.shields.io/badge/stack-vanilla%20JS%20%C2%B7%20no%20build-6B7A90?style=flat-square)
![Data](https://img.shields.io/badge/data-1025%20Pok%C3%A9mon-D94A3A?style=flat-square)
![License](https://img.shields.io/badge/license-MIT%20(code%20only)-3DA639?style=flat-square)

The Pokémon National Pokédex covers Generations 1–9 (No. 001–No. 1025). It is a fully static site: no framework, no build step, no backend. Clone it and run — at runtime it reads only its own static files and makes no external requests.

The interface follows a Liquid Glass style: translucent glass layers over slowly drifting background lights, dark by default with a light theme toggle.

- Live demo: https://yfeiwu.github.io/pokedex/
- Deployment: pure static files. Any host that can serve HTML will do; no Node.js runtime required.

<p align="center">
  <a href="docs/preview-en.jpg" title="View original image (1600×758)">
    <img src="docs/preview-en.jpg" alt="Pokémon National Pokédex landing screen: glassmorphism cards, Pikachu detail panel, type and generation filters" width="1200">
  </a>
</p>

## Contents

- [Features](#features)
- [Technical notes](#technical-notes)
- [Project structure](#project-structure)
- [Run locally](#run-locally)
- [Deployment](#deployment)
- [Rebuilding data](#rebuilding-data)
- [Asset sizes](#asset-sizes)
- [Data sources](#data-sources)
- [Known limitations](#known-limitations)
- [FAQ](#faq)
- [License and notices](#license-and-notices)

## Features

| Feature | Details |
|---|---|
| Search | Fuzzy matching across Chinese, English, and Japanese names, number (`25` or `#25`), and type names in any of the three languages |
| Filters | Multi-select types and generations, stackable with "favorites only"; type badges on cards are clickable filters |
| Sorting | By number / base stat total / name, ascending or descending |
| Detail view | Six base stats with bars and a radar chart, defensive type matchups (4× / 2× / 1 / 0.5× / 0.25× / 0×), evolution chain, Pokédex entries, cry |
| Random | A "Random" entry on the hero and in the top bar |
| Deep links | `#25` opens the detail view directly; one-click copy link; browser back/forward works |
| Local preferences | Favorites, theme, and interface language are stored in `localStorage` |
| Language | A top-bar button cycles through Chinese, English, and Japanese (showing the next language); defaults to Chinese, remembers the choice, and switches all UI copy, type and region labels, detail sections, ability names, Pokédex entries, and evolution conditions |
| Mobile | On small screens, language, theme and favorites collapse into a menu opened from the top-right button, while "Random" stays in the top bar; the search field gets more room |
| Keyboard accessible | The main area becomes `inert` while the drawer is open, and focus returns automatically; `Ctrl/⌘ K` focuses search |

## Technical notes

### Runtime

One `index.html`, one CSS file, one ES module — no framework, no bundler. List rendering, filtering, sorting, the drawer, deep links, and audio playback all live in `assets/app.js`; themes switch via CSS variables.

No framework because the state is simple enough: a single in-memory array of 1025 entries plus a few filter conditions, so recomputing the view costs far less than a framework's runtime overhead. The trade-off is no component reuse and hand-written DOM, so card and drawer templates are concentrated in a few functions instead of being scattered around.

### Data layers

Data is fetched at build time and read as static JSON at runtime, so the first paint doesn't depend on PokéAPI availability and no backend is needed.

| File | Contents | When loaded |
|---|---|---|
| `data/list.json` | id / name / en / ja / slug / types / gen / total, 1025 entries | First paint |
| `data/p/0-8.json` | Detail data split into 9 generation chunks of up to 128 entries each | On demand when opening a detail view |
| `data/evo.json` | Evolution chains, 540 entries | When opening a detail view |
| `data/meta.json` | Fetch timestamp and entry counts | First paint |

### Asset formats

- Artwork is AVIF in two sizes: 288px (list) and 480px (detail), lazy-loaded as cards enter the viewport.
- Cries are uniformly AAC-LC / M4A: iOS Safari doesn't support Ogg, and this is the only single format that covers both iOS and desktop. Opus sounds better at the same bitrate, but it isn't an option here.
- Fonts: Chinese and English use system fonts; the Japanese UI additionally loads a bundled Noto Sans JP subset (`assets/fonts/NotoSansJP.woff2`, about 549 KB, OFL-1.1), requested only in Japanese mode.

## Project structure

```
pokedex/
├── index.html              # Single-page entry
├── README.md               # English README (GitHub default)
├── server.mjs              # Local preview server (MIME, gzip, cache headers), zero dependencies
├── package.json            # npm scripts only; preview requires no packages
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── LICENSE                 # MIT, covers code only
├── NOTICE                  # Third-party assets, data, and trademark notices
├── assets/
│   ├── styles.css          # Styles; themes driven by CSS variables
│   ├── app.js              # All interaction logic
│   ├── fonts/              # Japanese font: Noto Sans JP subset + OFL license (loaded in Japanese mode only)
│   ├── img/t/              # Artwork 288px AVIF, 1025 files
│   ├── img/f/              # Artwork 480px AVIF, 1025 files
│   └── cries/              # Cries M4A, 1025 files
├── data/                   # JSON read at runtime, see the table above
├── docs/
│   ├── README.zh-CN.md     # Chinese README
│   ├── README.ja.md        # Japanese README
│   ├── preview-en.jpg      # README preview image, English UI (1600×758)
│   ├── preview-zh-CN.jpg   # README preview image, Chinese UI
│   └── preview-ja.jpg      # README preview image, Japanese UI
└── scripts/
    ├── fetch.mjs           # Fetches PokéAPI, generates data/*.json
    └── images.mjs          # Downloads official artwork, crops, resizes, converts to AVIF
```

## Run locally

### Requirements

| Purpose | Requirement | Notes |
|---|---|---|
| Preview only | Node.js ≥ 20.11 | `server.mjs` uses `import.meta.dirname`; no `npm install` needed |
| Re-fetching data | Node.js ≥ 22.19 | `scripts/fetch.mjs` depends on undici 8's `ProxyAgent` |

Node 22 LTS is recommended. Data, artwork, and cries are already committed, so **no re-fetch is needed after cloning** — in most cases you only need to preview.

### Steps

```bash
git clone https://github.com/yfeiwu/pokedex.git
cd pokedex
npm run dev            # → http://localhost:5173
```

`npm start` is equivalent to `npm run dev`; both run `node server.mjs`. The repository has zero runtime dependencies, so `npm install` can be skipped — it's only needed when regenerating data:

```bash
npm install            # installs sharp and undici, only needed for rebuilding data
```

Port and launch options:

```bash
PORT=8080 npm run dev      # change port (PowerShell: $env:PORT=8080; npm run dev)
node server.mjs            # call directly, equivalent and no npm needed
```

### Don't open index.html directly

The page reads `data/*.json` with `fetch()`, which the CORS policy blocks under the `file://` protocol; the page will stay stuck on the loading state. It must be served over HTTP — use `server.mjs`, or any static server from the deployment section below.

### Previewing with other static servers

| Tool | Command | Notes |
|---|---|---|
| Node (this repo) | `node server.mjs` | Recommended; handles MIME and gzip for `.avif`, `.m4a`, and `.json` |
| npx serve | `npx serve .` | Usually works; verify `.json` is served as `application/json` |
| Python | `python -m http.server 5173` | `.avif` / `.m4a` may be served as `application/octet-stream`; images usually still show, audio may not play |
| VS Code Live Server | Right-click `index.html` → Open with Live Server | Injects a reload script; fine for style checks only |

## Deployment

### General prerequisites

The site is pure static files, so deploying means "put these files where HTTP can reach them." Four constraints:

1. **Upload the whole directory**: `index.html`, `assets/`, and `data/` must keep their relative positions; `node_modules/`, `.git/`, `scripts/`, and `server.mjs` can be omitted (keeping them does no harm).
2. **No path changes needed**: all references are relative, so the site runs as-is at a domain root, in a subdirectory (e.g. `/pokedex/`), or under any bucket path — no base configuration required.
3. **No rewrite rules needed**: routing uses URL hashes (`#25`), so there is no front-end router 404 fallback to handle.
4. **MIME types must be correct**: ES modules are strictly MIME-checked — `.js` must be served as JavaScript; `.json` should be `application/json`; `.avif` → `image/avif`; `.m4a` → `audio/mp4`.

For compression, gzip or Brotli pays off on `html/css/js/json/svg` (`styles.css` 70 KB → about 15 KB); AVIF and M4A are already compressed and don't need it.

### Option 1: GitHub Pages

The live site currently uses this method. The source is the repository root on `main`; `.nojekyll` at the root disables Jekyll processing, so files are published as-is.

1. Push to `main`.
2. Repository Settings → Pages → Build and deployment, choose `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. It usually goes live within a minute; check build status under Settings → Pages.

Usage limits: sites are recommended to stay under 1 GB, 100 GB of bandwidth per month, and builds under 10 minutes each. The current site is about 35 MB, leaving plenty of headroom. To bind a custom domain, add a `CNAME` file at the repository root containing the domain.

### Option 2: Nginx

```bash
# 1. Copy static files (no Node.js runtime needed)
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

    # Don't cache the entry page so updates take effect immediately
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    # Scripts and styles use a ?v= version in HTML, so long caching is safe
    location ~* \.(css|js)$ {
        add_header Cache-Control "public, max-age=604800";
    }

    # Image, audio, and font filenames carry no version; after updates, rename or purge the CDN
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

Add the MIME types if missing from `mime.types` (recent versions usually include both):

```nginx
# Confirm or append in /etc/nginx/mime.types
image/avif  avif;
audio/mp4   m4a;
```

```bash
nginx -t && systemctl reload nginx
```

To deploy under a subpath (e.g. `https://example.com/pokedex/`), place the directory accordingly and replace `location /` with:

```nginx
location /pokedex/ {
    alias /var/www/pokedex/;
    try_files $uri $uri/ =404;
}
```

### Option 3: Object storage static website hosting

Alibaba Cloud OSS, Tencent Cloud COS, AWS S3, and the like all work; no server-side code is needed.

| Step | Key settings |
|---|---|
| 1. Create a bucket | Pick a nearby region; set read/write permission to "public read" (for S3, disable Block Public Access and configure a public read policy) |
| 2. Upload | Upload `index.html`, `assets/`, and `data/`, **keeping the directory hierarchy**; use ossutil / coscmd / aws s3 sync for bulk sync |
| 3. Static hosting | Enable "static website hosting" with default index `index.html`; an error document can be omitted (hash routing needs no fallback) |
| 4. Fix MIME types | Consoles often miss `.avif` and `.m4a` when inferring by extension; bulk-set them to `image/avif` and `audio/mp4`; confirm `.js` is `application/javascript` |
| 5. Disable forced download | Don't attach `Content-Disposition: attachment` to objects, or audio will download instead of play |
| 6. Allow Range | Confirm `Range` requests are supported; audio seeking depends on it |
| 7. Bind a domain | Bind a custom domain and configure HTTPS; for buckets in mainland China regions, the domain must have an ICP filing |

Bulk sync example for object storage (S3; other providers' commands are equivalent):

```bash
aws s3 sync . s3://my-bucket/pokedex/ \
  --exclude "node_modules/*" --exclude ".git/*" --exclude "scripts/*" \
  --exclude "*.md" --exclude "server.mjs" --exclude "package*.json" \
  --cache-control "public, max-age=3600"
```

### Option 4: CDN

A CDN is an acceleration layer on top of any of the above origins (an object storage domain, an Nginx origin, or GitHub Pages). Settings to enable:

| Setting | Suggested value | Reason |
|---|---|---|
| Compression | Enable Brotli + Gzip for `text/css`, `javascript`, `json`, `svg` | Text assets shrink by 70%+ |
| Origin Host | The origin host matching the certificate domain | Avoids 403s or certificate mismatches from the origin |
| Range pass-through | Enabled | Audio seeking and segmented loading |
| Cache rules | See the table below | Long cache for versioned assets, short cache for the entry page |
| HTTPS | Force redirect site-wide | The page has no mixed-content dependencies, so site-wide HTTPS is safe |

### Recommended cache policy

| Path | Cache-Control | Compression | Notes |
|---|---|---|---|
| `/index.html` | `no-cache` | gzip/br | Updates take effect immediately |
| `/assets/*.css`, `/assets/app.js` | `public, max-age=604800` | gzip/br | A `?v=` version is incremented in HTML, so this can be longer |
| `/assets/img/**`, `/assets/cries/**` | `public, max-age=2592000` | None | Filenames carry no version; after updates, rename or purge the CDN |
| `/assets/fonts/**` | `public, max-age=2592000` | None | woff2 is already compressed; loaded only in the Japanese UI and versioned via `?v=` in CSS |
| `/data/*.json` | `public, max-age=3600` | gzip/br | Data updates take effect within 1 hour |

## Rebuilding data

Only needed when updating data: PokéAPI data revisions, adding Generation 10, or regenerating artwork.

```bash
npm install        # needed the first time, installs sharp and undici
npm run fetch      # fetch from PokéAPI, generate data/*.json
npm run images     # download official artwork, crop, convert to two AVIF sizes
npm run build      # equivalent to fetch + images
```

Network and proxy: both scripts default to `http://127.0.0.1:7890` (a local development habit). For direct connections or a different proxy:

```bash
POKEDEX_PROXY=off npm run fetch                       # direct connection
POKEDEX_PROXY=http://127.0.0.1:1080 npm run fetch     # custom proxy
```

Other behavior:

- Fetch results are cached in `.pokedex-cache/` one level above the repository; reruns only fill in missing items. Delete the directory to force a full re-fetch.
- `scripts/images.mjs` supports resuming: rerunning after an interruption skips files that already exist.
- Transcoding cries to `assets/cries/*.m4a` is not part of the npm scripts: `fetch.mjs` only records the PokéAPI cry URLs. Batch AAC-LC conversion requires local ffmpeg, for example:

  ```bash
  ffmpeg -i in.ogg -c:a aac -b:a 64k -movflags +faststart assets/cries/25.m4a
  ```

## Asset sizes

| Component | Size |
|---|---|
| Artwork AVIF (1025 each at 288px + 480px) | 23.7 MB |
| Cries M4A (1025 files) | 8.6 MB |
| Data JSON | 1.8 MB |
| `index.html` + `styles.css` + `app.js` | 158 KB |
| Japanese font subset in `assets/fonts/` (woff2 + OFL license) | 553 KB |
| Total (excluding `.git`) | About 35 MB |

Only the hero artwork is preloaded on first paint; the rest lazy-loads as cards enter the viewport, and audio is requested only when you press play.

## Data sources

Base data comes from [PokéAPI](https://pokeapi.co) (`pokeapi.co/api/v2`): species, types, base stats, abilities, egg groups, Pokédex entries, and evolution chains. Artwork comes from official Pokémon artwork on pokemon.com (`assets.pokemon.com`), cropped and transcoded locally. Cries come from PokéAPI's cries repository, transcoded to AAC-LC.

Ownership of upstream data doesn't transfer because the API is open: PokéAPI is a community-maintained public API, and its content still belongs to the Pokémon rights holders. See [NOTICE](NOTICE) for details.

The type, stat, egg group, growth rate, color, habitat, and region labels shown in the UI are maintained in the trilingual mapping tables in `assets/app.js`. Species names, genera, Pokédex entries, and ability names ship in Chinese, English, and Japanese under `data/`.

Data is current through the Generation 9 *Scarlet / Violet* DLC, ending at No. 1025 Pecharunt; see `data/meta.json` for the fetch timestamp. Once Generation 10 is available, rerun `npm run fetch` to update.

## Known limitations

- The iOS mute switch silences web `<audio>`; this is system behavior. Fully avoiding it requires decoding and playing through the Web Audio API.
- Evolution conditions are built from `evolution_details`. In Chinese and Japanese modes, items, moves, and locations not covered by the mapping table fall back to English (title-cased from the slug); in English mode, names are derived from the slugs too.
- English ability names are generated by title-casing the PokéAPI ability slugs (for example `lightning-rod` → `Lightning Rod`), not fetched as a separate localized list; Chinese and Japanese ability names come from PokéAPI's localized names.
- Four species (No. 909, 922, 944, 997) have no Japanese Pokédex entry in PokéAPI yet; the Japanese UI falls back to the English text and labels it "EN · 日本語訳なし".
- Only default forms are included; regional forms, Mega Evolutions, Gigantamax, and similar variants (~326) are not included.
- Move lists and ability effect text are not included.
- There is no account system; favorites live only in the current browser.

## FAQ

| Symptom | Cause and fix |
|---|---|
| Page stuck loading, CORS error in console | Opened directly via `file://`; serve over HTTP instead |
| `npm run dev` fails to start | Node version is below 20.11; check with `node -v` |
| `npm install` reports `EBADENGINE` | undici 8 requires Node ≥ 22.19; upgrade Node, or skip installation (not needed for preview only) |
| Cards have no image, images 404 | `assets/img/` wasn't fully uploaded, or the directory hierarchy was lost during upload |
| Images show but audio doesn't play | `.m4a` Content-Type isn't `audio/mp4`, or the object has `Content-Disposition: attachment` |
| Audio progress can't be dragged | The origin or CDN doesn't allow `Range` requests |
| 404 after subpath deployment | `data/` and `assets/` aren't at the same level as `index.html`; the code uses relative paths, so keep the layout consistent |
| Old styles still appear after an update | `index.html` is cached, or the CDN wasn't purged; see the cache policy table |

## License and notices

Code and assets are licensed separately:

| Scope | Contents | License |
|---|---|---|
| Code | `index.html`, `assets/styles.css`, `assets/app.js`, `server.mjs`, `scripts/**` | MIT, see [LICENSE](LICENSE) |
| Assets | `assets/img/**`, `assets/cries/**` | Not covered by MIT; copyright belongs to the rights holders, see [NOTICE](NOTICE) |
| Data | `data/**` (including JSON compiled from upstream) | Not covered by MIT; same as assets, see [NOTICE](NOTICE) |

MIT lets you freely use, modify, and redistribute the code as long as you keep the copyright notice and license text; but you **cannot** redistribute artwork, cries, or Pokédex data as MIT-licensed content.

The repository contains no third-party runtime code, so no other open-source licenses need to accompany MIT; build-time dependencies sharp (Apache-2.0) and undici (MIT) are not distributed with the repository — see [NOTICE](NOTICE) for details.

Every source file (`index.html`, `assets/styles.css`, `assets/app.js`, `server.mjs`, `scripts/*.mjs`) starts with `SPDX-License-Identifier: MIT` and a copyright line, so machines can identify the license and redistributors can keep the notice.

This is a non-commercial fan project for learning and personal browsing. Pokémon names, images, audio, and text are the property of Nintendo / Creatures Inc. / GAME FREAK inc.; Pokémon, Pokédex, and character names are trademarks or registered trademarks of their respective owners. This project is not affiliated with, sponsored by, or authorized by Nintendo, Creatures Inc., GAME FREAK inc., or The Pokémon Company. Relevant assets will be removed upon request from the rights holders.
