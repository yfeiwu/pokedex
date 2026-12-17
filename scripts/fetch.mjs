// SPDX-License-Identifier: MIT · Copyright (c) 2026 yfeiwu
// 从 PokéAPI 抓取全国图鉴数据，生成前端可直接消费的分块 JSON
import fs from 'node:fs/promises';
import path from 'node:path';
import { ProxyAgent, setGlobalDispatcher } from 'undici';

// 代理：POKEDEX_PROXY 指定地址；设为空或 off 则直连
const PROXY = process.env.POKEDEX_PROXY ?? 'http://127.0.0.1:7890';
if (PROXY && PROXY !== 'off') setGlobalDispatcher(new ProxyAgent(PROXY));

const API = 'https://pokeapi.co/api/v2';
const ROOT = path.resolve(import.meta.dirname, '..');
const CACHE = path.resolve(ROOT, '..', '.pokedex-cache');
const OUT = path.join(ROOT, 'data');
const MAX_ID = 1025;
const CONCURRENCY = 5;
const failed = [];

await fs.mkdir(CACHE, { recursive: true });
await fs.mkdir(path.join(OUT, 'p'), { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(url, tries = 7) {
  const key = path.join(CACHE, url.replace(API, '').replace(/[^a-z0-9]/gi, '_') + '.json');
  try {
    return JSON.parse(await fs.readFile(key, 'utf8'));
  } catch {}
  for (let attempt = 0; attempt < tries; attempt++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 30000);
      const res = await fetch(url, { signal: ctrl.signal, headers: { 'User-Agent': 'pokedex/1.0' } });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      await fs.writeFile(key, JSON.stringify(json));
      return json;
    } catch (err) {
      if (attempt === tries - 1) {
        failed.push({ url, error: err.message });
        console.warn(`\n  ! 放弃 ${url} (${err.message})`);
        return null;
      }
      await sleep(900 * 2 ** attempt + Math.random() * 500);
    }
  }
}

async function pool(items, worker, concurrency = CONCURRENCY, label = '') {
  let cursor = 0;
  let done = 0;
  const total = items.length;
  const ticker = setInterval(() => {
    process.stdout.write(`\r  ${label} ${done}/${total}`);
  }, 500);
  const runners = Array.from({ length: concurrency }, async () => {
    while (cursor < total) {
      const i = cursor++;
      await worker(items[i], i);
      done++;
    }
  });
  await Promise.all(runners);
  clearInterval(ticker);
  process.stdout.write(`\r  ${label} ${total}/${total}\n`);
}

const pick = (arr, lang, key = 'name') => arr?.find((x) => x.language?.name === lang)?.[key];

// 多语言词条按版本新旧排序，取最新的简体中文
const VERSION_RANK = [
  'scarlet', 'violet', 'sword', 'shield', 'legends-arceus', 'sun', 'moon',
  'omega-ruby', 'alpha-sapphire', 'x', 'y', 'black-2', 'white-2', 'black', 'white',
];

function latestFlavor(entries, lang, joiner = ' ') {
  const list = entries.filter((e) => e.language?.name === lang);
  if (!list.length) return null;
  list.sort((a, b) => {
    const ra = VERSION_RANK.indexOf(a.version?.name);
    const rb = VERSION_RANK.indexOf(b.version?.name);
    return (ra === -1 ? 99 : ra) - (rb === -1 ? 99 : rb);
  });
  return list[0].flavor_text.replace(/[\n\f\r]+/g, joiner).replace(/\s{2,}/g, ' ').trim();
}

const CHAIN_CACHE = new Map();

async function buildChain(url) {
  if (CHAIN_CACHE.has(url)) return CHAIN_CACHE.get(url);
  const raw = await getJSON(url);
  const chainId = Number(url.split('/').filter(Boolean).pop());
  const parse = (node) => ({
    id: Number(node.species.url.split('/').filter(Boolean).pop()),
    name: node.species.name,
    zh: null,
    evo: node.evolution_details?.length ? node.evolution_details[0] : null,
    to: node.evolves_to.map(parse),
  });
  const tree = parse(raw.chain);
  const data = { chainId, tree };
  CHAIN_CACHE.set(url, data);
  return data;
}

function evoCondition(d) {
  if (!d) return null;
  const bits = [];
  if (d.min_level) bits.push(`Lv.${d.min_level}`);
  if (d.item) bits.push(`使用${d.item.name.replace(/-/g, ' ')}`);
  if (d.trigger?.name === 'trade') bits.push('通信交换');
  if (d.held_item) bits.push(`携带${d.held_item.name.replace(/-/g, ' ')}`);
  if (d.known_move) bits.push(`掌握 ${d.known_move.name.replace(/-/g, ' ')}`);
  if (d.known_move_type) bits.push(`掌握${d.known_move_type.name}属性招式`);
  if (d.location) bits.push(`在 ${d.location.name.replace(/-/g, ' ')}`);
  if (d.min_happiness) bits.push(`亲密度 ${d.min_happiness}`);
  if (d.time_of_day) bits.push(d.time_of_day === 'day' ? '白天' : d.time_of_day === 'night' ? '夜晚' : d.time_of_day);
  if (d.min_affection) bits.push(`友好度 ${d.min_affection}`);
  if (d.rain) bits.push('下雨时');
  if (d.upside_down) bits.push('倒置主机');
  if (d.gender === 1) bits.push('雌性');
  if (d.gender === 2) bits.push('雄性');
  return bits.join(' · ') || null;
}

// ---------- 1. 物种列表 ----------
console.log('[1/6] 获取全国图鉴物种列表…');
const speciesIndex = await getJSON(`${API}/pokemon-species?limit=1200&offset=0`);
const speciesRows = speciesIndex.results
  .map((r) => ({ url: r.url, id: Number(r.url.split('/').filter(Boolean).pop()) }))
  .filter((r) => r.id <= MAX_ID)
  .sort((a, b) => a.id - b.id);
console.log(`  共 ${speciesRows.length} 个物种`);

// ---------- 2. 物种详情 ----------
console.log('[2/6] 抓取物种详情（名称/分类/图鉴描述/进化链）…');
const speciesData = new Array(speciesRows.length);
await pool(speciesRows, async (row, i) => {
  const s = await getJSON(row.url);
  if (!s) { speciesData[i] = null; return; }
  speciesData[i] = {
    id: row.id,
    slug: s.name,
    nameZh: pick(s.names, 'zh-hans') || pick(s.names, 'zh-hant') || s.name,
    nameJa: pick(s.names, 'ja') || pick(s.names, 'ja-hrkt'),
    nameEn: pick(s.names, 'en') || s.name,
    genusZh: pick(s.genera, 'zh-hans', 'genus') || pick(s.genera, 'zh-hant', 'genus') || null,
    genusEn: s.genera.find((g) => g.language.name === 'en')?.genus || null,
    genusJa: pick(s.genera, 'ja', 'genus') || pick(s.genera, 'ja-hrkt', 'genus') || null,
    flavorZh: latestFlavor(s.flavor_text_entries, 'zh-hans') || latestFlavor(s.flavor_text_entries, 'zh-hant'),
    flavorEn: latestFlavor(s.flavor_text_entries, 'en'),
    // 日语原文用全角空格分词，行间换行直接拼接更自然
    flavorJa: latestFlavor(s.flavor_text_entries, 'ja', '') || latestFlavor(s.flavor_text_entries, 'ja-hrkt', ''),
    color: s.color?.name || null,
    gen: Number(s.generation.url.split('/').filter(Boolean).pop()),
    legendary: s.is_legendary,
    mythical: s.is_mythical,
    baby: s.is_baby,
    captureRate: s.capture_rate,
    growthRate: s.growth_rate?.name || null,
    eggGroups: s.egg_groups.map((g) => g.name),
    habitat: s.habitat?.name || null,
    chainUrl: s.evolution_chain?.url || null,
    varietySlug: s.varieties.find((v) => v.is_default)?.pokemon.name || s.name,
    genderRate: s.gender_rate,
  };
}, CONCURRENCY, '物种');

// ---------- 3. 宝可梦战斗数据 ----------
console.log('[3/6] 抓取属性/种族值/特性/身高体重…');
const mons = new Array(speciesData.length);
await pool(speciesData, async (s, i) => {
  if (!s) { mons[i] = null; return; }
  const p = await getJSON(`${API}/pokemon/${s.varietySlug}`);
  if (!p) { mons[i] = null; return; }
  mons[i] = {
    pid: p.id,
    types: p.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name),
    stats: p.stats.map((st) => ({ k: st.stat.name, v: st.base_stat })),
    height: p.height,
    weight: p.weight,
    abilities: p.abilities.map((a) => ({ slug: a.ability.name, hidden: a.is_hidden, slot: a.slot })),
    baseExp: p.base_experience,
    cry: p.cries?.latest || null,
  };
}, CONCURRENCY, '战斗');

// ---------- 4. 特性名称（中/日） ----------
const abilitySlugs = [...new Set(mons.flatMap((m) => m.abilities.map((a) => a.slug)))];
console.log(`[4/6] 抓取 ${abilitySlugs.length} 个特性名称…`);
const abilityZh = new Map();
const abilityJa = new Map();
await pool(abilitySlugs, async (slug) => {
  try {
    const a = await getJSON(`${API}/ability/${slug}`);
    abilityZh.set(slug, pick(a.names, 'zh-hans') || pick(a.names, 'zh-hant') || null);
    abilityJa.set(slug, pick(a.names, 'ja') || pick(a.names, 'ja-hrkt') || null);
  } catch {
    abilityZh.set(slug, null);
    abilityJa.set(slug, null);
  }
}, CONCURRENCY, '特性');

// ---------- 5. 进化链 ----------
const chainUrls = [...new Set(speciesData.map((s) => s.chainUrl).filter(Boolean))];
console.log(`[5/6] 抓取 ${chainUrls.length} 条进化链…`);
const chains = {};
await pool(chainUrls, async (url) => {
  try {
    const built = await buildChain(url);
    const idOf = (n) => n.id;
    const decorate = (node) => {
      node.zh = speciesData.find((s) => s?.id === node.id)?.nameZh || null;
      node.cond = evoCondition(node.evo);
      node.to.forEach(decorate);
      return node;
    };
    decorate(built.tree);
    chains[built.chainId] = built.tree;
  } catch (e) {
    console.warn('\n  进化链失败', url, e.message);
  }
}, CONCURRENCY, '进化链');

// ---------- 6. 组装输出 ----------
console.log('[6/6] 生成前端数据文件…');
const STAT_ORDER = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];
const valid = speciesData.map((s, i) => ({ s, m: mons[i] })).filter((r) => r.s && r.m);
console.log(`  有效记录 ${valid.length}`);

const list = valid.map(({ s, m }) => {
  return {
    id: s.id,
    name: s.nameZh,
    en: s.nameEn,
    ja: s.nameJa,
    slug: s.slug,
    types: m.types,
    gen: s.gen,
    total: m.stats.reduce((a, b) => a + b.v, 0),
  };
});

const bucketSize = 128;
const buckets = new Map();
const full = valid.map(({ s, m }) => {
  const stats = STAT_ORDER.map((k) => ({ k, v: m.stats.find((x) => x.k === k)?.v ?? 0 }));
  const record = {
    id: s.id,
    name: s.nameZh,
    nameEn: s.nameEn,
    nameJa: s.nameJa,
    slug: s.slug,
    genusZh: s.genusZh,
    genusEn: s.genusEn,
    genusJa: s.genusJa,
    flavorZh: s.flavorZh,
    flavorEn: s.flavorEn,
    flavorJa: s.flavorJa,
    types: m.types,
    stats,
    total: stats.reduce((a, b) => a + b.v, 0),
    height: m.height,
    weight: m.weight,
    abilities: m.abilities
      .sort((a, b) => a.slot - b.slot)
      .map((a) => ({
        slug: a.slug,
        name: abilityZh.get(a.slug) || a.slug.replace(/-/g, ' '),
        nameJa: abilityJa.get(a.slug) || null,
        hidden: a.hidden,
      })),
    baseExp: m.baseExp,
    gen: s.gen,
    color: s.color,
    legendary: s.legendary,
    mythical: s.mythical,
    baby: s.baby,
    captureRate: s.captureRate,
    growthRate: s.growthRate,
    eggGroups: s.eggGroups,
    habitat: s.habitat,
    genderRate: s.genderRate,
    chainId: s.chainUrl ? Number(s.chainUrl.split('/').filter(Boolean).pop()) : null,
    cry: m.cry,
  };
  const b = Math.floor((s.id - 1) / bucketSize);
  if (!buckets.has(b)) buckets.set(b, []);
  buckets.get(b).push(record);
  return record;
});

await fs.writeFile(path.join(OUT, 'list.json'), JSON.stringify(list), 'utf8');
for (const [b, rows] of buckets) {
  await fs.writeFile(path.join(OUT, 'p', `${b}.json`), JSON.stringify(rows), 'utf8');
}
await fs.writeFile(path.join(OUT, 'evo.json'), JSON.stringify(chains), 'utf8');

const meta = {
  count: list.length,
  bucketSize,
  buckets: buckets.size,
  chains: Object.keys(chains).length,
  generatedAt: new Date().toISOString(),
  source: 'PokeAPI',
};
await fs.writeFile(path.join(OUT, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');

const size = (n) => (n / 1024).toFixed(1) + ' KB';
const listSize = (await fs.stat(path.join(OUT, 'list.json'))).size;
const evoSize = (await fs.stat(path.join(OUT, 'evo.json'))).size;
console.log(`\n完成：${list.length} 只宝可梦`);
console.log(`  list.json ${size(listSize)} · evo.json ${size(evoSize)} · ${buckets.size} 个详情分块`);
if (failed.length) {
  console.log(`  ${failed.length} 个请求最终失败：`);
  failed.slice(0, 10).forEach((f) => console.log('   -', f.url));
  console.log('  重新运行脚本可基于缓存续跑。');
}
