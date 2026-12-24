# ポケモン全国図鑑

**日本語** | [English](../README.md) | [简体中文](README.zh-CN.md)

[![ライブデモ](https://img.shields.io/badge/demo-yfeiwu.github.io%2Fpokedex-3C5A99?style=flat-square)](https://yfeiwu.github.io/pokedex/)
![スタック](https://img.shields.io/badge/stack-vanilla%20JS%20%C2%B7%20no%20build-6B7A90?style=flat-square)
![データ](https://img.shields.io/badge/data-1025%20Pok%C3%A9mon-D94A3A?style=flat-square)
![ライセンス](https://img.shields.io/badge/license-MIT%20(code%20only)-3DA639?style=flat-square)

「ポケモン全国図鑑」は第1世代から第9世代（No.001–No.1025）までを収録した完全な静的サイト。フレームワークもビルドもバックエンドも不要で、クローンすればそのまま動く。実行時は同梱の静的ファイルだけを読み込み、外部サービスへは一切リクエストしない。

UI は Liquid Glass スタイル：半透明のガラス層がゆっくり漂う背景の光の上に重なり、既定はダークテーマでライトテーマに切り替えられる。

- ライブデモ：https://yfeiwu.github.io/pokedex/
- 配布形態：完全な静的ファイル。HTML を配信できる場所ならどこにでも置け、Node ランタイムは不要

<p align="center">
  <a href="preview-ja.jpg" title="元画像を表示（1600×758）">
    <img src="preview-ja.jpg" alt="ポケモン全国図鑑のファーストビュー：ガラス調のカード、ピカチュウの詳細パネル、タイプと世代のフィルター" width="1200">
  </a>
</p>

## 目次

- [機能](#機能)
- [技術メモ](#技術メモ)
- [プロジェクト構成](#プロジェクト構成)
- [ローカルで動かす](#ローカルで動かす)
- [デプロイ](#デプロイ)
- [データの再生成](#データの再生成)
- [アセットのサイズ](#アセットのサイズ)
- [データ提供元](#データ提供元)
- [既知の制限](#既知の制限)
- [よくある質問](#よくある質問)
- [ライセンスと注意事項](#ライセンスと注意事項)

## 機能

| 機能 | 内容 |
|---|---|
| 検索 | 中国語名・英語名・日本語名、番号（`25` または `#25`）、タイプ名（中/英/日）のあいまい検索 |
| 絞り込み | タイプと世代の複数選択。「お気に入りのみ」と重ねて使える。カード上のタイプバッジをクリックしても絞り込める |
| 並び替え | 番号 / 種族値合計 / 名前、昇順・降順 |
| 詳細 | 6種類の種族値（数値バー＋レーダーチャート）、防御時のタイプ相性（4× / 2× / 1 / 0.5× / 0.25× / 0×）、進化チェーン、図鑑説明、鳴き声 |
| 乱択 | ファーストビューとトップバーに「乱択」ボタン |
| ディープリンク | `#25` で詳細を直接開ける。リンクのワンクリックコピー、ブラウザの戻る/進むも動作 |
| ローカル設定 | お気に入り、テーマ、表示言語を `localStorage` に保存 |
| 言語切替 | トップバーのボタンで中国語・English・日本語を順に切り替え（ボタンには次の言語を表示）。既定は中国語で、選択を記憶。UI 文言、タイプ・地方ラベル、詳細セクション、とくせい名、図鑑説明、進化条件まで切り替わる |
| モバイル | 小さい画面では言語・テーマ・お気に入りを右上のボタンから開くメニューにまとめ、「乱択」はトップバーに残す。検索欄も広くなる |
| キーボード操作 | メニュー展開中はメイン領域を `inert` にし、閉じるとフォーカスが戻る。`Ctrl/⌘ K` で検索欄にフォーカス |

## 技術メモ

### ランタイム

`index.html` 1枚、CSS 1本、ES Module 1本。フレームワークもバンドラーも使わない。リスト描画、絞り込み、並び替え、メニュー、ディープリンク、音声再生はすべて `assets/app.js` にあり、テーマは CSS 変数で切り替える。

フレームワークを使わない理由は状態が十分に単純だから：1025件のメモリ上の配列と少数の絞り込み条件だけで、ビューを再計算するコストはフレームワークの実行時オーバーヘッドよりはるかに小さい。代償はコンポーネントの再利用がなく DOM を手書きする必要があることだが、その分カードとメニューのテンプレートは散らばらず少数の関数にまとまっている。

### データ構成

データはビルド時に取得し、実行時は静的 JSON を読むだけなので、初回描画が PokéAPI の稼働状況に左右されず、バックエンドも不要。

| ファイル | 内容 | 読み込みタイミング |
|---|---|---|
| `data/list.json` | id / name / en / ja / slug / types / gen / total、1025件 | 初回描画 |
| `data/p/0-8.json` | 詳細データ。世代ごとに最大128件の9ファイルに分割 | 詳細を開いたときに必要分だけ |
| `data/evo.json` | 進化チェーン、540件 | 詳細を開いたとき |
| `data/meta.json` | 取得日時と件数 | 初回描画 |

### アセット形式

- アートワークは AVIF を2サイズ：288px（リスト用）と 480px（詳細用）。カードがビューポートに入ったら遅延読み込みする。
- 鳴き声は AAC-LC / M4A に統一：iOS Safari は Ogg に非対応で、iOS とデスクトップの両方を1形式でカバーできる唯一の選択肢。同じビットレートなら Opus のほうが高音質だが、ここでは使えない。
- フォント：中国語・英語はシステムフォント。日本語 UI では同梱の Noto Sans JP サブセット（`assets/fonts/NotoSansJP.woff2`、約549 KB、OFL-1.1）を追加で読み込み、日本語モードのときだけリクエストする。

## プロジェクト構成

```
pokedex/
├── index.html              # シングルページのエントリー
├── README.md               # 英語版 README（GitHub の既定表示）
├── server.mjs              # ローカル確認用サーバー（MIME、gzip、キャッシュヘッダー）、依存なし
├── package.json            # npm スクリプトのみ。確認だけならパッケージ不要
├── .nojekyll               # GitHub Pages の Jekyll 処理を無効化
├── LICENSE                 # MIT、コードのみが対象
├── NOTICE                  # サードパーティ素材・データ・商標の表記
├── assets/
│   ├── styles.css          # スタイル。テーマは CSS 変数で切り替え
│   ├── app.js              # インタラクションのすべて
│   ├── fonts/              # 日本語フォント Noto Sans JP サブセットと OFL ライセンス（日本語 UI のみ）
│   ├── img/t/              # アートワーク 288px AVIF、1025枚
│   ├── img/f/              # アートワーク 480px AVIF、1025枚
│   └── cries/              # 鳴き声 M4A、1025件
├── data/                   # 実行時に読む JSON（上の表を参照）
├── docs/
│   ├── README.zh-CN.md     # 中国語版 README
│   ├── README.ja.md        # 日本語版 README（このファイル）
│   ├── preview-en.jpg      # 英語 UI の README 用プレビュー画像（1600×758）
│   ├── preview-zh-CN.jpg   # 中国語 UI の README 用プレビュー画像
│   └── preview-ja.jpg      # 日本語 UI の README 用プレビュー画像
└── scripts/
    ├── fetch.mjs           # PokéAPI から取得し data/*.json を生成
    └── images.mjs          # 公式アートワークを取得・切り抜き・リサイズし AVIF に変換
```

## ローカルで動かす

### 動作環境

| 用途 | 要件 | 備考 |
|---|---|---|
| 確認のみ | Node.js ≥ 20.11 | `server.mjs` は `import.meta.dirname` を使用。`npm install` は不要 |
| データの再取得 | Node.js ≥ 22.19 | `scripts/fetch.mjs` は undici 8 の `ProxyAgent` に依存 |

Node 22 LTS を推奨。データ、アートワーク、鳴き声はすでにリポジトリに含まれているため、**クローン後に再取得は不要** — 多くの場合、確認だけで済む。

### 手順

```bash
git clone https://github.com/yfeiwu/pokedex.git
cd pokedex
npm run dev            # → http://localhost:5173
```

`npm start` は `npm run dev` と同等で、どちらも `node server.mjs` を実行する。実行時依存はゼロなので `npm install` は省略できる。必要なのはデータを再生成するときだけ：

```bash
npm install            # sharp と undici をインストール。データ再生成時のみ
```

ポートと起動方法：

```bash
PORT=8080 npm run dev      # ポート変更（PowerShell：$env:PORT=8080; npm run dev）
node server.mjs            # 直接実行。同等で npm も不要
```

### HTML ファイルを直接開かない

ページは `fetch()` で `data/*.json` を読むため、`file://` プロトコルでは CORS ポリシーにブロックされ、読み込み中のまま止まる。HTTP 経由で開くこと — `server.mjs` か、後述のデプロイ方法にある任意の静的サーバーを使う。

### ほかの静的サーバーで確認する

| ツール | コマンド | 注意 |
|---|---|---|
| Node（本リポジトリ） | `node server.mjs` | 推奨。`.avif`、`.m4a`、`.json` の MIME と gzip に対応済み |
| npx serve | `npx serve .` | 通常は使える。`.json` が `application/json` で返るか確認 |
| Python | `python -m http.server 5173` | `.avif` / `.m4a` が `application/octet-stream` 扱いになる場合がある。画像は表示されても音声は再生されないことがある |
| VS Code Live Server | `index.html` を右クリック → Open with Live Server | リロード用スクリプトが注入される。スタイル確認向け |

## デプロイ

### 共通の前提

サイトは完全な静的ファイルなので、デプロイとは「これらのファイルを HTTP で参照できる場所に置く」ことに尽きる。制約は4点：

1. **ディレクトリごとアップロード**：`index.html`、`assets/`、`data/` の相対位置を保つこと。`node_modules/`、`.git/`、`scripts/`、`server.mjs` は省略可（残しても害はない）。
2. **パスの変更は不要**：参照はすべて相対パスなので、ドメイン直下でもサブディレクトリ（例：`/pokedex/`）でも、任意のバケットパスでもそのまま動く。base の設定は不要。
3. **リライト規則は不要**：ルーティングは URL ハッシュ（`#25`）を使うため、フロントエンドルーターの 404 フォールバックは不要。
4. **MIME タイプを正しく設定**：ES Module は MIME を厳密に検査する。`.js` は JavaScript の MIME で返すこと。`.json` は `application/json`、`.avif` → `image/avif`、`.m4a` → `audio/mp4`。

圧縮について：gzip や Brotli は `html/css/js/json/svg` で効果が大きい（`styles.css` 70 KB → 約 15 KB）。AVIF と M4A は圧縮済みなので不要。

### 方法 1: GitHub Pages

現在の公開サイトはこの方法を使っている。公開元は `main` ブランチのルートで、ルートの `.nojekyll` が Jekyll 処理を無効化するため、ファイルはそのまま公開される。

1. `main` にプッシュする。
2. リポジトリの Settings → Pages → Build and deployment で `Deploy from a branch` を選び、ブランチは `main`、フォルダーは `/ (root)`。
3. 通常1分以内に反映される。ビルド状況は Settings → Pages で確認できる。

利用枠：サイトは 1 GB 以内、月間 100 GB の帯域、1回のビルドは10分以内が推奨。現在は約35 MBで余裕がある。独自ドメインを割り当てる場合は、リポジトリのルートにドメインを書いた `CNAME` ファイルを追加する。

### 方法 2: Nginx

```bash
# 1. 静的ファイルをコピー（Node ランタイムは不要）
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

    # エントリーページはキャッシュしない（更新を即時反映）
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    # スクリプトとスタイルは HTML 側で ?v= のバージョンを更新するので長期キャッシュ可
    location ~* \.(css|js)$ {
        add_header Cache-Control "public, max-age=604800";
    }

    # 画像・音声・フォントのファイル名にバージョンは含まれない。長期キャッシュ後は改名か CDN パージが必要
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

MIME を追記（`mime.types` にない場合。新しいバージョンには通常含まれる）：

```nginx
# /etc/nginx/mime.types に確認または追記
image/avif  avif;
audio/mp4   m4a;
```

```bash
nginx -t && systemctl reload nginx
```

サブパス（例：`https://example.com/pokedex/`）にデプロイする場合は、ディレクトリを対応する位置に置き、`location /` を次に置き換える：

```nginx
location /pokedex/ {
    alias /var/www/pokedex/;
    try_files $uri $uri/ =404;
}
```

### 方法 3: オブジェクトストレージの静的ウェブサイトホスティング

Alibaba Cloud OSS、Tencent Cloud COS、AWS S3 などいずれも可。サーバー側コードは一切不要。

| 手順 | 主な設定 |
|---|---|
| 1. バケット作成 | 近いリージョンを選ぶ。読み書き権限は「パブリック読み取り」に設定（S3 は Block Public Access を無効化し、公開読み取りポリシーを設定） |
| 2. アップロード | `index.html`、`assets/`、`data/` を**ディレクトリ階層を保って**アップロード。ossutil / coscmd / aws s3 sync で一括同期できる |
| 3. 静的ホスティング | 「静的ウェブサイトホスティング」を有効化し、既定インデックスを `index.html` に。エラードキュメントは不要（ハッシュルーティングにフォールバックは不要） |
| 4. MIME 修正 | コンソールは拡張子からの推測で `.avif` や `.m4a` を漏らしやすい。`image/avif`、`audio/mp4` に一括変更し、`.js` が `application/javascript` であることを確認 |
| 5. 強制ダウンロードを解除 | オブジェクトに `Content-Disposition: attachment` を付けない。付けると音声が再生ではなくダウンロードになる |
| 6. Range を許可 | `Range` リクエストに対応していることを確認。音声のシークに必要 |
| 7. ドメイン設定 | 独自ドメインを割り当て HTTPS を設定。中国本土リージョンのバケットはドメインの ICP 届出が必要 |

オブジェクトストレージの一括同期例（S3。他社のコマンドも同等）：

```bash
aws s3 sync . s3://my-bucket/pokedex/ \
  --exclude "node_modules/*" --exclude ".git/*" --exclude "scripts/*" \
  --exclude "*.md" --exclude "server.mjs" --exclude "package*.json" \
  --cache-control "public, max-age=3600"
```

### 方法 4: CDN

CDN は上記のいずれか（オブジェクトストレージのドメイン、Nginx オリジン、GitHub Pages）をオリジンとする高速化レイヤー。有効にする設定：

| 項目 | 推奨値 | 理由 |
|---|---|---|
| 圧縮 | Brotli + Gzip を有効化。対象に `text/css`、`javascript`、`json`、`svg` | テキスト資産を70%以上削減できる |
| オリジン Host | 証明書のドメインと一致するオリジン Host | オリジン側の 403 や証明書不一致を避ける |
| Range パススルー | 有効 | 音声のシークと分割読み込み |
| キャッシュ規則 | 以下の表を参照 | バージョン付き資産は長期、エントリーは短期 |
| HTTPS | サイト全体でリダイレクト | 混在コンテンツ依存がないので、全サイト HTTPS にできる |

### 推奨キャッシュポリシー

| パス | Cache-Control | 圧縮 | 備考 |
|---|---|---|---|
| `/index.html` | `no-cache` | gzip/br | 更新を即時反映 |
| `/assets/*.css`、`/assets/app.js` | `public, max-age=604800` | gzip/br | HTML 側で `?v=` を更新するのでさらに長くてもよい |
| `/assets/img/**`、`/assets/cries/**` | `public, max-age=2592000` | なし | ファイル名にバージョンなし。更新時は改名か CDN パージ |
| `/assets/fonts/**` | `public, max-age=2592000` | なし | woff2 は圧縮済み。日本語 UI のときだけ読み込み、CSS 内の `?v=` で更新 |
| `/data/*.json` | `public, max-age=3600` | gzip/br | データ更新は1時間以内に反映 |

## データの再生成

データを更新するときだけ実行する：PokéAPI のデータ改訂、第10世代の追加、アートワークの再生成。

```bash
npm install        # 初回のみ必要。sharp と undici をインストール
npm run fetch      # PokéAPI から取得し data/*.json を生成
npm run images     # 公式アートワークを取得・切り抜き、2サイズの AVIF に変換
npm run build      # fetch + images と同等
```

ネットワークとプロキシ：どちらのスクリプトも既定で `http://127.0.0.1:7890` を使う（ローカル開発の習慣）。直結や別プロキシの場合：

```bash
POKEDEX_PROXY=off npm run fetch                       # 直結
POKEDEX_PROXY=http://127.0.0.1:1080 npm run fetch     # プロキシ指定
```

その他の挙動：

- 取得結果はリポジトリの1つ上の `.pokedex-cache/` にキャッシュされ、再実行では不足分だけを取得する。ディレクトリを削除すると全件再取得になる。
- `scripts/images.mjs` は中断からの再開に対応し、再実行時は既存ファイルをスキップする。
- 鳴き声 `assets/cries/*.m4a` への変換は npm スクリプトに含まれない。`fetch.mjs` は PokéAPI の cry URL を記録するだけなので、AAC-LC への一括変換はローカルの ffmpeg で手動で行う。例：

  ```bash
  ffmpeg -i in.ogg -c:a aac -b:a 64k -movflags +faststart assets/cries/25.m4a
  ```

## アセットのサイズ

| コンポーネント | サイズ |
|---|---|
| アートワーク AVIF（288px + 480px 各1025枚） | 23.7 MB |
| 鳴き声 M4A（1025件） | 8.6 MB |
| データ JSON | 1.8 MB |
| `index.html` + `styles.css` + `app.js` | 158 KB |
| 日本語フォントのサブセット `assets/fonts/`（woff2 + OFL ライセンス） | 553 KB |
| 合計（`.git` を除く） | 約35 MB |

初回描画で先読みするのはファーストビューのアートワーク1枚だけ。残りはカードがビューポートに入ったら遅延読み込みし、音声は再生ボタンを押したときだけリクエストする。

## データ提供元

基本データは [PokéAPI](https://pokeapi.co)（`pokeapi.co/api/v2`）から：種族、タイプ、種族値、とくせい、タマゴグループ、図鑑説明、進化チェーン。アートワークは pokemon.com の公式アートワーク（`assets.pokemon.com`）を取得し、ローカルで切り抜き・変換したもの。鳴き声は PokéAPI の cries リポジトリを AAC-LC に変換している。

API が公開されていても上流データの権利は移転しない。PokéAPI はコミュニティ運営の公開 API であり、その内容の権利はポケモン系列の権利者に帰属する。詳細は [NOTICE](../NOTICE) を参照。

UI で使うタイプ、種族値、タマゴグループ、成長速度、色、生息地、地方などのラベルは `assets/app.js` の三言語マッピング表で一元管理している。種族名、分類、図鑑説明、とくせい名は `data/` に中国語・英語・日本語の3言語分を保存している。

データは第9世代『スカーレット／バイオレット』DLC まで。末尾は No.1025 モモワロウ（Pecharunt）。取得日時は `data/meta.json` を参照。第10世代が登場したら `npm run fetch` を再実行すれば追加できる。

## 既知の制限

- iOS の消音スイッチは Web の `<audio>` を消音する。OS の仕様であり、完全に避けるには Web Audio API でのデコード再生が必要。
- 進化条件は `evolution_details` から組み立てる。中国語・日本語モードではマッピング表にない道具・わざ・場所名が英語にフォールバックする（slug をタイトルケース化したもの）。英語モードでも名前は slug から生成する。
- 英語のとくせい名は PokéAPI の slug をタイトルケース化して生成しており（例：`lightning-rod` → `Lightning Rod`）、公式の英語名リストを別途取得していない。中国語・日本語のとくせい名は PokéAPI のローカライズ名を使う。
- No.909、922、944、997 の4匹は PokéAPI に日本語の図鑑説明がない。日本語 UI では英語原文にフォールバックし、「EN · 日本語訳なし」と表示する。
- 既定の姿のみ収録。リージョンフォーム、メガ進化、キョダイマックスなど約326種は含まない。
- わざリストととくせいの効果テキストは含まない。
- アカウント機能はなく、お気に入りは現在のブラウザにのみ保存される。

## よくある質問

| 症状 | 原因と対処 |
|---|---|
| ページが読み込み中のまま、コンソールに CORS | `file://` で直接開いている。HTTP 経由で開く |
| `npm run dev` が起動しない | Node が 20.11 未満。`node -v` で確認 |
| `npm install` が `EBADENGINE` を出す | undici 8 は Node ≥ 22.19 が必要。Node を上げるか、インストール自体を省略（確認だけなら不要） |
| カードに画像が出ない、画像が 404 | `assets/img/` が不完全、またはアップロード時にディレクトリ階層が失われた |
| 画像は出るが音が出ない | `.m4a` の Content-Type が `audio/mp4` でない、またはオブジェクトに `Content-Disposition: attachment` が付いている |
| 音声の進捗をドラッグできない | オリジンまたは CDN が `Range` リクエストを許可していない |
| サブパスへのデプロイ後に 404 | `data/`、`assets/` が `index.html` と同じ階層にない。コードは相対パスなので配置を揃える |
| 更新後も古いスタイルが見える | `index.html` がキャッシュされている、または CDN をパージしていない。キャッシュポリシー表を参照 |

## ライセンスと注意事項

コードと素材は別々にライセンスされる。境界は次のとおり：

| 範囲 | 内容 | ライセンス |
|---|---|---|
| コード | `index.html`、`assets/styles.css`、`assets/app.js`、`server.mjs`、`scripts/**` | MIT、[LICENSE](../LICENSE) を参照 |
| 素材 | `assets/img/**`、`assets/cries/**` | MIT の対象外。著作権は権利者に帰属、[NOTICE](../NOTICE) を参照 |
| データ | `data/**`（上流から整備した JSON を含む） | MIT の対象外。素材と同じ扱い、[NOTICE](../NOTICE) を参照 |

MIT は著作権表示とライセンス全文を残すことを条件に、コードの自由な利用・改変・再配布を認める。ただし、アートワーク、鳴き声、図鑑データを **MIT コンテンツとして再配布することはできない**。

リポジトリにサードパーティの実行時コードは含まれないため、MIT 以外のオープンソースライセンスを同梱する必要はない。ビルド時の依存 sharp（Apache-2.0）と undici（MIT）はリポジトリに含まれない。詳細は [NOTICE](../NOTICE#第三方代码) を参照。

各ソースファイル（`index.html`、`assets/styles.css`、`assets/app.js`、`server.mjs`、`scripts/*.mjs`）の先頭には `SPDX-License-Identifier: MIT` と著作権表示があり、機械的な識別と再配布時の表示保持ができる。

本プロジェクトは非営利のファンメイド作品で、学習と個人利用のみを目的とする。ポケモンに関する名称・画像・音声・テキストの著作権は Nintendo / Creatures Inc. / GAME FREAK inc. に帰属する。Pokémon、ポケモンおよびキャラクター名は各社の商標または登録商標であり、本プロジェクトは Nintendo、Creatures Inc.、GAME FREAK inc.、The Pokémon Company と提携・後援・許諾関係にない。権利者からの要請があれば関連素材を削除する。
