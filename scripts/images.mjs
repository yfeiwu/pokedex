// SPDX-License-Identifier: MIT · Copyright (c) 2026 yfeiwu
// 下载官方美术图，裁掉透明边距并输出双尺寸 AVIF
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { ProxyAgent, setGlobalDispatcher } from 'undici';

// 代理：POKEDEX_PROXY 指定地址；设为空或 off 则直连
const PROXY = process.env.POKEDEX_PROXY ?? 'http://127.0.0.1:7890';
if (PROXY && PROXY !== 'off') setGlobalDispatcher(new ProxyAgent(PROXY));

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.resolve(ROOT, '..', '.pokedex-cache', 'img');
const OUT_T = path.join(ROOT, 'assets', 'img', 't');
const OUT_F = path.join(ROOT, 'assets', 'img', 'f');
const CONCURRENCY = 8;
const MAX = 1025;
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

await fs.mkdir(SRC, { recursive: true });
await fs.mkdir(OUT_T, { recursive: true });
await fs.mkdir(OUT_F, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function exists(p) {
  try { return (await fs.stat(p)).size > 0; } catch { return false; }
}

async function download(id) {
  const file = path.join(SRC, `${id}.png`);
  if (await exists(file)) return;
  const url = `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(id).padStart(3, '0')}.png`;
  for (let i = 0; i < 5; i++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30000);
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 2000) throw new Error('payload too small');
      await fs.writeFile(file, buf);
      return;
    } catch (e) {
      if (i === 4) throw e;
      await sleep(600 * 2 ** i + Math.random() * 400);
    }
  }
}

async function convert(id) {
  const src = path.join(SRC, `${id}.png`);
  const t = path.join(OUT_T, `${id}.avif`);
  const f = path.join(OUT_F, `${id}.avif`);
  if (await exists(t) && await exists(f)) return;

  await sharp(src).trim({ threshold: 10 })
    .resize(252, 252, { fit: 'contain', background: TRANSPARENT })
    .extend({ top: 34, bottom: 34, left: 34, right: 34, background: TRANSPARENT })
    .avif({ quality: 62, effort: 4 })
    .toFile(t);

  await sharp(src).trim({ threshold: 10 })
    .resize(378, 378, { fit: 'contain', background: TRANSPARENT })
    .extend({ top: 51, bottom: 51, left: 51, right: 51, background: TRANSPARENT })
    .avif({ quality: 66, effort: 4 })
    .toFile(f);
}

let cursor = 0;
let done = 0;
let bytes = 0;
const ids = Array.from({ length: MAX }, (_, i) => i + 1);
const total = ids.length;
const failed = [];

const ticker = setInterval(() => {
  process.stdout.write(`\r  进度 ${done}/${total} · 已写入 ${(bytes / 1048576).toFixed(1)} MB   `);
}, 400);

const workers = Array.from({ length: CONCURRENCY }, async () => {
  while (cursor < total) {
    const id = ids[cursor++];
    try {
      await download(id);
      await convert(id);
      const [a, b] = await Promise.all([
        fs.stat(path.join(OUT_T, `${id}.avif`)),
        fs.stat(path.join(OUT_F, `${id}.avif`)),
      ]);
      bytes += a.size + b.size;
    } catch (e) {
      failed.push({ id, error: e.message });
    }
    done++;
  }
});

await Promise.all(workers);
clearInterval(ticker);
process.stdout.write(`\r  完成 ${total} 张 · 输出 ${(bytes / 1048576).toFixed(1)} MB\n`);
if (failed.length) {
  console.log(`  ${failed.length} 张失败：`, failed.slice(0, 8).map((f) => f.id).join(', '));
}
