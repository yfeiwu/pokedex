/* ============================================================
   Liquid Pokédex — 应用逻辑
   SPDX-License-Identifier: MIT · Copyright (c) 2026 yfeiwu
   本文件属代码部分，按 MIT 授权；立绘、叫声、数据见 NOTICE
   ============================================================ */

const art = (id, size = 't') => `assets/img/${size}/${id}.avif`;

const TYPES = {
  normal:   { zh: '一般', c: '#8F948C' },
  fire:     { zh: '火',   c: '#E2612A' },
  water:    { zh: '水',   c: '#3B8AE0' },
  electric: { zh: '电',   c: '#D2A411' },
  grass:    { zh: '草',   c: '#4C9A40' },
  ice:      { zh: '冰',   c: '#45A9B8' },
  fighting: { zh: '格斗', c: '#BC3A2E' },
  poison:   { zh: '毒',   c: '#95409C' },
  ground:   { zh: '地面', c: '#AC8129' },
  flying:   { zh: '飞行', c: '#7383D6' },
  psychic:  { zh: '超能力', c: '#DB4472' },
  bug:      { zh: '虫',   c: '#7E9420' },
  rock:     { zh: '岩石', c: '#98822F' },
  ghost:    { zh: '幽灵', c: '#5A519A' },
  dragon:   { zh: '龙',   c: '#5540CB' },
  dark:     { zh: '恶',   c: '#57503F' },
  steel:    { zh: '钢',   c: '#6F7E93' },
  fairy:    { zh: '妖精', c: '#C9689A' },
};

const GENS = { 1: '关都', 2: '城都', 3: '丰缘', 4: '神奥', 5: '合众', 6: '卡洛斯', 7: '阿罗拉', 8: '伽勒尔', 9: '帕底亚' };
// 世代色：取各世代代表作的版本色，保证九个色相互相可辨
const GEN_COLORS = {
  1: '#c9453f', // 关都 · 红
  2: '#a87f1a', // 城都 · 金
  3: '#2c8f6d', // 丰缘 · 翠
  4: '#4a7cc0', // 神奥 · 珍珠蓝
  5: '#565f6e', // 合众 · 黑白石墨
  6: '#2a86a6', // 卡洛斯 · 天青
  7: '#d9641f', // 阿罗拉 · 日橙
  8: '#b04478', // 伽勒尔 · 品红
  9: '#6f53bd', // 帕底亚 · 紫罗兰
};
const STATS = { hp: '体力', attack: '攻击', defense: '防御', 'special-attack': '特攻', 'special-defense': '特防', speed: '速度' };
const GROWTH = { slow: '慢', medium: '中等', fast: '快', 'medium-slow': '较慢', 'slow-then-very-fast': '先慢后快', 'fast-then-very-slow': '先快后慢' };
const COLOR = {
  black: '黑色', blue: '蓝色', brown: '褐色', gray: '灰色', green: '绿色',
  pink: '粉色', purple: '紫色', red: '红色', white: '白色', yellow: '黄色',
};
const EGG = {
  monster: '怪兽', water1: '水中1', bug: '虫', flying: '飞行', field: '陆上', ground: '陆上',
  fairy: '妖精', plant: '植物', grass: '植物', humanlike: '人形', water3: '水中3',
  mineral: '矿物', amorphous: '不定形', water2: '水中2', ditto: '百变怪', dragon: '龙', undiscovered: '未发现',
};
const HABITAT = {
  cave: '洞窟', forest: '森林', grassland: '草原', mountain: '山地', rare: '稀有',
  'rough-terrain': '崎岖地带', sea: '海洋', urban: '城市', 'waters-edge': '水边',
};

const ITEM_ZH = {
  'thunder-stone': '雷之石', 'moon-stone': '月之石', 'fire-stone': '火之石', 'leaf-stone': '叶之石',
  'sun-stone': '日之石', 'water-stone': '水之石', 'kings-rock': '王者之证', 'metal-coat': '金属膜',
  protector: '保护甲', 'oval-stone': '椭圆形石头', 'dragon-scale': '龙之鳞片', 'black-augurite': '黑奇石',
  electirizer: '电力增幅器', magmarizer: '岩浆增幅器', 'up-grade': '升级数据', 'dubious-disc': '可疑光盘',
  'shiny-stone': '光之石', 'dusk-stone': '暗之石', 'razor-fang': '锐利之牙', 'razor-claw': '锐利之爪',
  'peat-block': '泥炭块', 'dawn-stone': '觉醒之石', 'reaper-cloth': '灵界之布', 'deep-sea-tooth': '深海之牙',
  'deep-sea-scale': '深海鳞片', sachet: '香水袋', 'whipped-dream': '泡沫奶油', 'tart-apple': '酸酸苹果',
  'sweet-apple': '甜甜苹果', 'syrupy-apple': '糖浆苹果', 'cracked-pot': '破裂的茶壶', 'strawberry-sweet': '草莓糖饰',
  'metal-alloy': '复合金属', 'auspicious-armor': '庆祝之铠', 'malicious-armor': '咒术之铠',
  'ice-stone': '冰之石', 'unremarkable-teacup': '残缺的茶壶',
};
const MOVE_ZH = {
  rollout: '滚动', 'ancient-power': '原始之力', mimic: '模仿', 'double-hit': '二连击',
  'twin-beam': '双重光束', 'hyper-drill': '超钻', stomp: '踩踏', 'dragon-pulse': '龙之波动',
  'dragon-cheer': '龙声鼓舞', taunt: '挑衅',
};
const LOC_ZH = {
  'mt-coronet': '天冠山', 'eterna-forest': '白岱森林', 'sinnoh-route-217': '神奥 217 号道路',
  'dusty-bowl': '沙尘洼地', 'vast-poni-canyon': '波尼大峡谷', 'mount-lanakila': '拉纳基拉山',
};

/* 攻击属性 → 防守属性倍率（第六世代起，18 属性） */
const MATCHUP = {
  normal:   { rock: .5, ghost: 0, steel: .5 },
  fire:     { fire: .5, water: .5, grass: 2, ice: 2, bug: 2, rock: .5, dragon: .5, steel: 2 },
  water:    { fire: 2, water: .5, grass: .5, ground: 2, rock: 2, dragon: .5 },
  electric: { water: 2, electric: .5, grass: .5, ground: 0, flying: 2, dragon: .5 },
  grass:    { fire: .5, water: 2, grass: .5, poison: .5, ground: 2, flying: .5, bug: .5, rock: 2, dragon: .5, steel: .5 },
  ice:      { fire: .5, water: .5, grass: 2, ice: .5, ground: 2, flying: 2, dragon: 2, steel: .5 },
  fighting: { normal: 2, ice: 2, poison: .5, flying: .5, psychic: .5, bug: .5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: .5 },
  poison:   { grass: 2, poison: .5, ground: .5, rock: .5, ghost: .5, steel: 0, fairy: 2 },
  ground:   { fire: 2, electric: 2, grass: .5, poison: 2, flying: 0, bug: .5, rock: 2, steel: 2 },
  flying:   { electric: .5, grass: 2, fighting: 2, bug: 2, rock: .5, steel: .5 },
  psychic:  { fighting: 2, poison: 2, psychic: .5, dark: 0, steel: .5 },
  bug:      { fire: .5, grass: 2, fighting: .5, poison: .5, flying: .5, psychic: 2, ghost: .5, dark: 2, steel: .5, fairy: .5 },
  rock:     { fire: 2, ice: 2, fighting: .5, ground: .5, flying: 2, bug: 2, steel: .5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: .5 },
  dragon:   { dragon: 2, steel: .5, fairy: 0 },
  dark:     { fighting: .5, psychic: 2, ghost: 2, dark: .5, fairy: .5 },
  steel:    { fire: .5, water: .5, electric: .5, ice: 2, rock: 2, steel: .5, fairy: 2 },
  fairy:    { fire: .5, fighting: 2, poison: .5, dragon: 2, dark: 2, steel: .5 },
};
const MU_GROUPS = [
  [4, '4×', '受到 4 倍伤害'],
  [2, '2×', '受到 2 倍伤害'],
  [.5, '1/2×', '受到 1/2 伤害'],
  [.25, '1/4×', '受到 1/4 伤害'],
  [0, '0×', '完全免疫'],
];

function formatCond(d) {
  if (!d) return null;
  const bits = [];
  if (d.min_level) bits.push(`Lv.${d.min_level}`);
  if (d.item) bits.push(`使用${ITEM_ZH[d.item.name] || d.item.name.replace(/-/g, ' ')}`);
  if (d.trigger?.name === 'trade') bits.push(d.trade_species ? `与${d.trade_species.name}交换` : '通信交换');
  if (d.held_item) bits.push(`携带${ITEM_ZH[d.held_item.name] || d.held_item.name.replace(/-/g, ' ')}`);
  if (d.known_move) bits.push(`学会${MOVE_ZH[d.known_move.name] || d.known_move.name.replace(/-/g, ' ')}`);
  if (d.known_move_type) bits.push(`学会${typeName(d.known_move_type.name)}属性招式`);
  if (d.location) bits.push(`在${LOC_ZH[d.location.name] || d.location.name.replace(/-/g, ' ')}`);
  if (d.min_happiness) bits.push(`亲密度 ${d.min_happiness}`);
  if (d.min_affection) bits.push(`友好度 ${d.min_affection}`);
  if (d.min_beauty) bits.push(`美丽度 ${d.min_beauty}`);
  if (d.time_of_day) bits.push(d.time_of_day === 'day' ? '白天' : d.time_of_day === 'night' ? '夜晚' : d.time_of_day);
  if (d.rain || d.needs_overworld_rain) bits.push('下雨时');
  if (d.upside_down || d.turn_upside_down) bits.push('倒置主机');
  if (d.gender === 1) bits.push('雌性');
  if (d.gender === 2) bits.push('雄性');
  if (d.relative_physical_stats === 1) bits.push('攻击 > 防御');
  if (d.relative_physical_stats === 0) bits.push('攻击 = 防御');
  if (d.relative_physical_stats === -1) bits.push('攻击 < 防御');
  if (d.party_species) bits.push(`队伍中有${d.party_species.name}`);
  if (d.party_type) bits.push(`队伍有${typeName(d.party_type.name)}属性`);
  if (d.min_steps) bits.push(`走 ${d.min_steps} 步`);
  if (d.min_damage_taken) bits.push(`承受 ${d.min_damage_taken} 伤害`);
  return bits.join(' · ') || null;
}

const PAGE = 60;
const MAX_ID = 1025;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const typeName = (t) => TYPES[t]?.zh ?? t;
const typeColor = (t) => TYPES[t]?.c ?? '#8FA0BF';
const pad = (n) => String(n).padStart(3, '0');

const state = {
  all: [],
  byId: new Map(),
  view: [],
  types: new Set(),
  gens: new Set(),
  sort: 'id',
  dir: 1,
  q: '',
  favOnly: false,
  favs: readFavs(),
  rendered: 0,
  detailId: null,
};

// 各排序字段的自然方向：编号正序、种族值倒序（强到弱）、名称正序
const SORT_DIR_DEFAULT = { id: 1, total: -1, name: 1 };

function updateDirBtn() {
  const btn = el.sortDir;
  if (!btn) return;
  const desc = state.dir < 0;
  btn.classList.toggle('is-desc', desc);
  const text = btn.querySelector('.dir-text');
  if (text) text.textContent = desc ? '倒序' : '正序';
  btn.setAttribute('aria-label', `切换排序方向（当前${desc ? '倒序' : '正序'}）`);
  btn.title = `当前${desc ? '倒序' : '正序'}，点击切换为${desc ? '正序' : '倒序'}`;
}

function readFavs() {
  try {
    const raw = JSON.parse(localStorage.getItem('pokedex-favs') || '[]');
    return new Set(Array.isArray(raw) ? raw.filter((n) => Number.isInteger(n)) : []);
  } catch {
    return new Set();
  }
}

const el = {
  main: $('main'),
  grid: $('#grid'),
  empty: $('#empty'),
  emptyTitle: $('#emptyTitle'),
  emptyDesc: $('#emptyDesc'),
  loader: $('#loader'),
  sentinel: $('#sentinel'),
  resultText: $('#resultText'),
  resetBtn: $('#resetBtn'),
  typeRow: $('#typeRow'),
  genRow: $('#genRow'),
  q: $('#q'),
  favBtn: $('#favBtn'),
  favCount: $('#favCount'),
  drawer: $('#drawer'),
  scrim: $('#scrim'),
  drawerScroll: $('#drawerScroll'),
  topbar: $('#topbar'),
  heroPanel: $('.hero-panel'),
  themeBtn: $('#themeBtn'),
  sortDir: $('#sortDir'),
  toTop: $('#toTop'),
  toast: $('#toast'),
};

/* ---------- 主题 ---------- */
const THEME_KEY = 'pokedex-theme';

function applyTheme(theme, persist) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#070a11' : '#eef1f8');
  el.themeBtn.setAttribute('aria-label', theme === 'dark' ? '切换为浅色主题' : '切换为深色主题');
  el.themeBtn.setAttribute('title', theme === 'dark' ? '切换为浅色主题' : '切换为深色主题');
  if (persist) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }
}

function initTheme() {
  const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(current, false);
  el.themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    el.themeBtn.animate(
      [{ transform: 'rotate(0deg) scale(1)' }, { transform: 'rotate(-24deg) scale(.88)' }, { transform: 'rotate(0deg) scale(1)' }],
      { duration: 420, easing: 'cubic-bezier(.32,1.4,.36,1)' }
    );
  });
}

const bucketCache = new Map();
let evoData = null;
let evoPromise = null;
let io = null;
let closeTimer = null;
let toastTimer = null;
let boostLock = false;
let reqToken = 0;
let lastFocus = null;
let modalOpen = false;

/* ---------- 启动 ---------- */
async function boot() {
  renderSkeletons(12);

  let list;
  try {
    list = await fetch('./data/list.json').then((r) => r.json());
  } catch (err) {
    console.error(err);
    el.grid.innerHTML = '';
    el.loader.hidden = true;
    el.resultText.textContent = '图鉴数据载入失败，请刷新页面重试。';
    return;
  }

  state.all = list;
  state.byId = new Map(list.map((p) => [p.id, p]));
  $$('[data-count]')[0].dataset.count = String(list.length);

  buildFilters();
  setHero(25);
  applyFilters({ keepScroll: true });
  initStats();
  syncFavCount();
  observeSentinel();
  initHash();
  warmEvo();
  loadMeta();
}

function renderSkeletons(n) {
  el.grid.innerHTML = Array.from({ length: n }, () => '<div class="skeleton"></div>').join('');
}

/* 进化链数据体积较大，首屏渲染完再空闲加载 */
function warmEvo() {
  if ('requestIdleCallback' in window) requestIdleCallback(() => loadEvo(), { timeout: 3000 });
  else setTimeout(() => loadEvo(), 1200);
}

function loadEvo() {
  if (!evoPromise) {
    evoPromise = fetch('./data/evo.json')
      .then((r) => r.json())
      .then((d) => (evoData = d))
      .catch(() => (evoData = {}));
  }
  return evoPromise;
}

function loadMeta() {
  fetch('./data/meta.json')
    .then((r) => r.json())
    .then((m) => {
      if (!m?.generatedAt) return;
      const d = new Date(m.generatedAt);
      const day = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
      $('#dataMeta').textContent = `数据版本 ${day}`;
    })
    .catch(() => {});
}

/* ---------- 筛选器 ---------- */
function buildFilters() {
  fillChips(el.typeRow, 'type', Object.entries(TYPES).map(([k, v]) => [k, v.zh, v.c]));
  fillChips(el.genRow, 'gen', Object.entries(GENS).map(([k, v]) => [k, `${k} · ${v}`, GEN_COLORS[k]]));
}

function fillChips(row, key, items) {
  row.innerHTML =
    `<button class="chip active" data-${key}="__all" style="--tc:#8F948C">全部</button>` +
    items.map(([k, label, color]) => `<button class="chip" data-${key}="${k}" style="--tc:${color || '#8F948C'}">${label}</button>`).join('');
}

function syncChips() {
  $$('.chip', el.typeRow).forEach((c) => {
    const k = c.dataset.type;
    c.classList.toggle('active', k === '__all' ? state.types.size === 0 : state.types.has(k));
  });
  $$('.chip', el.genRow).forEach((c) => {
    const k = c.dataset.gen;
    c.classList.toggle('active', k === '__all' ? state.gens.size === 0 : state.gens.has(Number(k)));
  });
}

function bindChips(row, key, set, cast) {
  row.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    const raw = btn.dataset[key];
    if (raw === '__all') set.clear();
    else {
      const v = cast(raw);
      set.has(v) ? set.delete(v) : set.add(v);
    }
    syncChips();
    applyFilters();
  });
}

/* ---------- 筛选 ---------- */
function applyFilters({ keepScroll = false, forceScroll = false } = {}) {
  const q = state.q.trim().toLowerCase();
  const qNum = /^#?0*(\d{1,4})$/.exec(q);

  state.view = state.all
    .filter((p) => {
      if (state.favOnly && !state.favs.has(p.id)) return false;
      if (state.gens.size && !state.gens.has(p.gen)) return false;
      if (state.types.size && !p.types.some((t) => state.types.has(t))) return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.en.toLowerCase().includes(q) ||
          p.slug.includes(q) ||
          p.types.some((t) => typeName(t).includes(q)) ||
          (qNum && p.id === Number(qNum[1]));
        if (!hit) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const d = state.dir;
      if (state.sort === 'total') return (a.total - b.total) * d || a.id - b.id;
      if (state.sort === 'name') return (a.name.localeCompare(b.name, 'zh-CN') * d) || a.id - b.id;
      return (a.id - b.id) * d;
    });

  el.grid.innerHTML = '';
  state.rendered = 0;
  renderBatch();
  updateResult();

  if (!keepScroll) {
    const top = $('#toolbar').getBoundingClientRect().top + window.scrollY - 88;
    if (forceScroll || window.scrollY > top + 120) window.scrollTo({ top, behavior: 'smooth' });
  }
}

function renderBatch() {
  if (state.rendered >= state.view.length) return;
  const slice = state.view.slice(state.rendered, state.rendered + PAGE);
  const frag = document.createDocumentFragment();
  const tpl = $('#cardTpl');

  slice.forEach((p, i) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    node.style.setProperty('--tc', typeColor(p.types[0]));
    node.dataset.id = p.id;
    node.style.animationDelay = `${Math.min(i, 16) * 20}ms`;
    node.setAttribute('aria-label', `${p.name}，${p.en}，编号 ${p.id}`);

    node.querySelector('.dex-no').textContent = '#' + pad(p.id);

    const img = node.querySelector('img');
    img.src = art(p.id, 't');
    img.alt = p.name;
    img.addEventListener('error', () => {
      img.remove();
      node.querySelector('.card-visual').classList.add('no-img');
    }, { once: true });

    node.querySelector('.card-name').textContent = p.name;
    node.querySelector('.card-en').textContent = p.en;
    node.querySelector('.type-chips').innerHTML = p.types
      .map((t) => `<button type="button" class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="筛选${typeName(t)}属性">${typeName(t)}</button>`)
      .join('');

    const fav = node.querySelector('.fav-toggle');
    if (state.favs.has(p.id)) fav.classList.add('on');
    fav.addEventListener('click', (ev) => {
      ev.stopPropagation();
      toggleFav(p.id, fav);
    });

    frag.appendChild(node);
  });

  el.grid.appendChild(frag);
  state.rendered += slice.length;
  el.loader.hidden = state.rendered >= state.view.length;
}

function updateResult() {
  const n = state.view.length;
  const active = Boolean(state.types.size || state.gens.size || state.q.trim() || state.favOnly);
  const noFav = state.favOnly && state.favs.size === 0;
  const avg = n ? Math.round(state.view.reduce((sum, p) => sum + p.total, 0) / n) : 0;

  el.resultText.innerHTML = n
    ? `${active ? '筛选结果' : '全国图鉴'} <b>${n}</b> 只${state.favOnly ? '收藏' : '宝可梦'} · 平均种族值 <b>${avg}</b>`
    : noFav
      ? '收藏夹还是空的'
      : '没有匹配的宝可梦';
  el.resetBtn.hidden = !active;
  el.empty.hidden = n > 0;
  el.sentinel.style.display = n > 0 ? '' : 'none';
  if (n === 0) {
    el.loader.hidden = true;
    el.emptyTitle.textContent = noFav ? '还没有收藏' : '没有找到这只宝可梦';
    el.emptyDesc.textContent = noFav
      ? '在卡片右上角点击心形，把喜欢的宝可梦收进来。'
      : state.favOnly
        ? '收藏中没有符合当前筛选的宝可梦，试试放宽条件。'
        : '换一个名称、属性，或清除当前筛选条件试试。';
  }
}

/* ---------- 收藏 ---------- */
function toggleFav(id, btn) {
  if (state.favs.has(id)) {
    state.favs.delete(id);
    btn?.classList.remove('on');
  } else {
    state.favs.add(id);
    btn?.classList.add('on');
  }
  try { localStorage.setItem('pokedex-favs', JSON.stringify([...state.favs])); } catch {}
  syncFavCount();
  if (state.favOnly) applyFilters({ keepScroll: true });
}
function syncFavCount() {
  el.favCount.textContent = state.favs.size;
  el.favBtn.setAttribute('aria-pressed', String(state.favOnly));
}

/* ---------- 无限滚动 ---------- */
function observeSentinel() {
  if (io) io.disconnect();
  io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) boost();
  }, { rootMargin: '700px 0px' });
  io.observe(el.sentinel);
}

function boost() {
  if (boostLock) return;
  boostLock = true;
  const step = () => {
    if (state.rendered >= state.view.length) {
      boostLock = false;
      el.loader.hidden = true;
      return;
    }
    renderBatch();
    const r = el.sentinel.getBoundingClientRect();
    if (r.top < window.innerHeight + 900) requestAnimationFrame(step);
    else { boostLock = false; el.loader.hidden = true; }
  };
  requestAnimationFrame(step);
}

/* ---------- 首屏展示 ---------- */
function setHero(id) {
  const p = state.byId.get(id);
  if (!p) return;
  const tc = typeColor(p.types[0]);
  el.heroPanel.style.setProperty('--tc', tc);
  $('#heroNo').textContent = '#' + pad(p.id);
  $('#heroName').textContent = p.name;
  $('#heroEn').textContent = p.en;
  const img = $('#heroImg');
  img.src = art(p.id, 'f');
  img.alt = p.name;
  $('#heroTypes').innerHTML = p.types
    .map((t) => `<button type="button" class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="筛选${typeName(t)}属性">${typeName(t)}</button>`)
    .join('');
  el.heroPanel.dataset.id = p.id;
}

/* ---------- 数字滚动 ---------- */
function initStats() {
  const nodes = $$('[data-count]');
  const statsIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const node = en.target;
      const target = Number(node.dataset.count);
      const start = performance.now();
      const dur = 1300;
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        node.textContent = Math.round(target * eased).toLocaleString('en-US');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      statsIo.unobserve(node);
    });
  }, { threshold: .4 });
  nodes.forEach((n) => statsIo.observe(n));
}

/* ---------- 详情 ---------- */
async function loadBucket(id) {
  const b = Math.floor((id - 1) / 128);
  if (!bucketCache.has(b)) {
    bucketCache.set(b, fetch(`./data/p/${b}.json`).then((r) => r.json()));
  }
  const rows = await bucketCache.get(b);
  return rows.find((r) => r.id === id) || null;
}

async function openDetail(id, push = true) {
  stopCry();
  clearTimeout(closeTimer);
  const token = ++reqToken;
  const p = await loadBucket(id).catch(() => null);
  if (!p || token !== reqToken) return;

  // 首次打开且进化链尚未就绪时补齐；正常已在空闲阶段预热
  if (p.chainId && !evoData) {
    await loadEvo();
    if (token !== reqToken) return;
  }

  state.detailId = id;
  const tc = typeColor(p.types[0]);
  document.body.style.setProperty('--tone', tc);
  el.drawer.style.setProperty('--tc', tc);
  el.drawerScroll.style.setProperty('--tc', tc);

  el.drawer.hidden = false;  el.scrim.hidden = false;
  el.drawerScroll.innerHTML = detailHtml(p);
  el.drawerScroll.scrollTop = 0;

  requestAnimationFrame(() => requestAnimationFrame(() => {
    el.drawer.classList.add('show');
    el.scrim.classList.add('show');
  }));

  requestAnimationFrame(() => {
    setTimeout(() => {
      $$('.bar i', el.drawerScroll).forEach((bar) => { bar.style.width = bar.dataset.w + '%'; });
    }, 140);
  });

  document.body.style.overflow = 'hidden';

  if (!modalOpen) {
    modalOpen = true;
    lastFocus = document.activeElement;
    el.main.inert = true;
    el.topbar.inert = true;
    requestAnimationFrame(() => el.drawer.focus({ preventScroll: true }));
  }

  if (push) {
    try { history.replaceState(null, '', '#' + pad(id)); } catch {}
  }
}

function closeDetail() {
  stopCry();
  el.drawer.classList.remove('show');
  el.scrim.classList.remove('show');
  document.body.style.overflow = '';
  state.detailId = null;
  reqToken++;
  closeTimer = setTimeout(() => {
    el.drawer.hidden = true;
    el.scrim.hidden = true;
    el.drawerScroll.innerHTML = '';
  }, 620);

  el.main.inert = false;
  el.topbar.inert = false;
  modalOpen = false;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  lastFocus = null;

  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  document.body.style.removeProperty('--tone');
}

/* 防守端属性相性：攻击方倍率连乘 */
function matchups(types) {
  const out = new Map();
  for (const [atk, chart] of Object.entries(MATCHUP)) {
    let mult = 1;
    for (const def of types) mult *= chart[def] ?? 1;
    if (mult === 1) continue;
    if (!out.has(mult)) out.set(mult, []);
    out.get(mult).push(atk);
  }
  return out;
}

/* 叫声：单例 Audio，点击才请求，AAC/M4A 全平台兼容 */
let cryAudio = null;
let cryBtn = null;

function stopCry() {
  if (cryAudio && !cryAudio.paused) {
    cryAudio.pause();
    cryAudio.currentTime = 0;
  }
  if (cryBtn) {
    cryBtn.classList.remove('is-playing');
    cryBtn.setAttribute('aria-pressed', 'false');
    cryBtn.setAttribute('aria-label', '播放叫声');
    cryBtn.setAttribute('title', '播放叫声');
    cryBtn = null;
  }
}

function toggleCry(id, btn) {
  if (cryBtn === btn && cryAudio && !cryAudio.paused) { stopCry(); return; }
  stopCry();
  if (!cryAudio) {
    cryAudio = new Audio();
    cryAudio.preload = 'none';
    cryAudio.volume = .7;
    cryAudio.addEventListener('ended', stopCry);
  }
  cryBtn = btn;
  cryAudio.src = `assets/cries/${id}.m4a`;
  btn.classList.add('is-playing');
  btn.setAttribute('aria-pressed', 'true');
  btn.setAttribute('aria-label', '停止叫声');
  btn.removeAttribute('title');
  const pending = cryAudio.play();
  if (pending && typeof pending.catch === 'function') {
    pending.catch(() => { if (cryBtn === btn) stopCry(); });
  }
}

function cryButton(id) {
  return `<button class="cry-btn" type="button" data-cry="${id}" aria-label="播放叫声" aria-pressed="false" title="播放叫声">
      <svg viewBox="0 0 24 24" class="ico cry-play" aria-hidden="true"><path d="M4 9.5h3.2L11.4 6v12L7.2 14.5H4z"/><path d="M15.4 9.3a4 4 0 0 1 0 5.4"/><path d="M18 6.7a7.6 7.6 0 0 1 0 10.6"/></svg>
      <svg viewBox="0 0 24 24" class="ico cry-stop" aria-hidden="true"><rect x="7.5" y="7.5" width="9" height="9" rx="2.2"/></svg>
    </button>`;
}

// 性别符号用内联 SVG：iOS 上 ♂/♀ 会回退到 Apple Color Emoji，
// 字面尺寸与基线都和正文不一致，表现为符号掉到数字下方。
function sexIco(kind) {
  return kind === 'm'
    ? '<svg class="g-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.6" cy="14.4" r="5"/><path d="M13.6 10.4 19.8 4.2"/><path d="M15.2 4.2h4.6v4.6"/></svg>'
    : '<svg class="g-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.9" r="5"/><path d="M12 14v6.8"/><path d="M9.1 18.1h5.8"/></svg>';
}

function detailHtml(p) {
  const tc = typeColor(p.types[0]);
  const evo = evoData && p.chainId ? evoData[p.chainId] : null;
  const maxStat = 180;

  const statsHtml = p.stats.map((s) => `
    <div class="stat-row">
      <span class="k">${STATS[s.k] || s.k}</span>
      <span class="bar"><i data-w="${Math.min(100, (s.v / maxStat) * 100).toFixed(1)}"></i></span>
      <span class="v">${s.v}</span>
    </div>`).join('');

  const male = ((8 - p.genderRate) / 8 * 100);
  const female = (p.genderRate / 8 * 100);
  const fmt = (v) => (Number.isInteger(v) ? v : v.toFixed(1));
  const gender = p.genderRate === -1
    ? '无性别'
    : p.genderRate === 0
      ? '仅雄性'
      : p.genderRate === 8
        ? '仅雌性'
        : `${fmt(male)}%${sexIco('m')}<span class="g-sep">/</span>${fmt(female)}%${sexIco('f')}`;

  const info = [
    ['身高', `${(p.height / 10).toFixed(1)}<small>m</small>`],
    ['体重', `${(p.weight / 10).toFixed(1)}<small>kg</small>`],
    ['捕获率', `${p.captureRate}<small>/255</small>`],
    ['基础经验', `${p.baseExp ?? '—'}`],
    ['成长速度', GROWTH[p.growthRate] || p.growthRate || '—'],
    ['性别比例', gender, 'is-gender'],
    ['蛋组', p.eggGroups.map((g) => EGG[g] || g).join(' / ') || '—'],
    ['颜色', COLOR[p.color] || '—'],
    p.habitat ? ['栖息地', HABITAT[p.habitat] || '未知'] : null,
  ].filter(Boolean).map(([k, v, cls]) => `<div class="info-cell"><span class="k">${k}</span><span class="v${cls ? ` ${cls}` : ''}">${v}</span></div>`).join('');

  const abilities = p.abilities.map((a, i) => `
    <div class="ability">
      <span class="num">0${i + 1}</span>
      <span class="name">${a.name}</span>
      ${a.hidden ? '<span class="tag">隐藏特性</span>' : ''}
      <span class="slug">${a.slug}</span>
    </div>`).join('');

  const flavor = p.flavorZh
    ? { text: p.flavorZh, lang: null }
    : p.flavorEn
      ? { text: p.flavorEn, lang: 'EN' }
      : null;

  const mu = matchups(p.types);
  const muHtml = MU_GROUPS
    .filter(([m]) => mu.has(m))
    .map(([m, label, note]) => {
      const tone = m >= 2 ? 'weak' : m === 0 ? 'none' : 'safe';
      const chips = mu.get(m)
        .map((t) => `<button type="button" class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="筛选${typeName(t)}属性">${typeName(t)}</button>`)
        .join('');
      return `<div class="mu-row"><span class="mu-label is-${tone}" title="${note}">${label}</span><div class="mu-chips">${chips}</div></div>`;
    }).join('');

  return `
  <div class="detail-hero" style="--tc:${tc}">
    <div class="detail-no">NATIONAL DEX · #${pad(p.id)}</div>
    <div class="detail-visual">
      <span class="detail-watermark">${pad(p.id)}</span>
      <img src="${art(p.id, 'f')}" alt="${p.name}">
    </div>
  </div>

  <div class="detail-title" style="--tc:${tc}">
    <div class="detail-name">
      <h2 id="dName">${p.name}</h2>
      ${cryButton(p.id)}
    </div>
    <div class="detail-sub">
      <span class="detail-en">${p.nameEn}</span>
      <span class="detail-sep"></span>
      <span class="detail-ja">${p.nameJa || ''}</span>
      ${p.genusZh || p.genusEn ? `<span class="detail-genus">${p.genusZh || p.genusEn}</span>` : ''}
      ${p.legendary ? '<span class="detail-genus">传说</span>' : ''}
      ${p.mythical ? '<span class="detail-genus">幻之宝可梦</span>' : ''}
    </div>
    <div class="detail-types">
      ${p.types.map((t) => `<button class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="筛选${typeName(t)}属性">${typeName(t)}</button>`).join('')}
    </div>
  </div>

  ${flavor ? `<p class="flavor${flavor.lang ? ' is-en' : ''}" style="--tc:${tc}"><span class="flavor-badge">图鉴</span>${flavor.text}${flavor.lang ? '<span class="flavor-lang">EN · 暂无中文译文</span>' : ''}</p>` : ''}

  <section class="detail-section">
    <div class="section-head">
      <h3>Base Stats · 种族值</h3>
      <span class="hint">总和 <b>${p.total}</b></span>
    </div>
    <div class="stat-rows">${statsHtml}</div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>Profile · 基本信息</h3><span class="hint">第 ${p.gen} 世代${GENS[p.gen] ? ` · ${GENS[p.gen]}` : ''}</span></div>
    <div class="info-grid">${info}</div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>Matchups · 属性相性</h3><span class="hint">受到攻击时</span></div>
    <div class="matchup">${muHtml}</div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>Abilities · 特性</h3></div>
    <div class="ability-list">${abilities || '<p class="hint">暂无数据</p>'}</div>
  </section>

  ${evo ? `
  <section class="detail-section">
    <div class="section-head"><h3>Evolution · 进化链</h3><span class="hint">点击切换</span></div>
    <div class="evo-track">${evoTree(evo, p.id)}</div>
  </section>` : ''}

  <div class="detail-nav">
    <button class="nav-btn" data-step="-1" ${p.id <= 1 ? 'disabled' : ''}>
      <svg viewBox="0 0 24 24" class="ico"><path d="M15 6l-6 6 6 6"/></svg> 上一只
    </button>
    <button class="nav-btn" data-copy title="复制这一只的链接">
      <svg viewBox="0 0 24 24" class="ico"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg> 复制链接
    </button>
    <button class="nav-btn" data-step="1" ${p.id >= MAX_ID ? 'disabled' : ''}>
      下一只 <svg viewBox="0 0 24 24" class="ico"><path d="M9 6l6 6-6 6"/></svg>
    </button>
  </div>`;
}

function evoArrow(cond) {
  return `<span class="evo-arrow">
    <svg viewBox="0 0 24 24" class="ico"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
    ${cond ? `<em>${cond}</em>` : ''}
  </span>`;
}

function evoNode(n, currentId) {
  const sp = state.byId.get(n.id);
  const tc = sp ? typeColor(sp.types[0]) : '#8FA0BF';
  return `<button class="evo-node ${n.id === currentId ? 'current' : ''}" data-goto="${n.id}" style="--tc:${tc}">
    <img src="${art(n.id, 't')}" alt="${n.zh || n.name}" loading="lazy">
    <span>${n.zh || n.name}</span>
  </button>`;
}

function evoTree(node, currentId) {
  const head = evoNode(node, currentId);
  if (!node.to?.length) return head;
  if (node.to.length === 1) {
    return head + evoArrow(formatCond(node.to[0].evo)) + evoTree(node.to[0], currentId);
  }
  const branches = node.to
    .map((c) => `<div class="evo-branch">${evoArrow(formatCond(c.evo))}${evoTree(c, currentId)}</div>`)
    .join('');
  return head + `<div class="evo-split">${branches}</div>`;
}

/* ---------- 交互 ---------- */
function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), 1800);
}

async function copyLink() {
  if (!state.detailId) return;
  const base = location.protocol === 'file:' ? location.href.split('#')[0] : location.origin + location.pathname;
  const url = `${base}#${pad(state.detailId)}`;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    ta.remove();
  }
  toast('链接已复制');
}

function filterByType(t) {
  state.types.clear();
  state.types.add(t);
  state.gens.clear();
  state.q = '';
  state.favOnly = false;
  el.q.value = '';
  syncChips();
  syncFavCount();
  closeDetail();
  applyFilters({ forceScroll: true });
}

el.grid.addEventListener('click', (e) => {
  // 卡片里的属性徽章优先于整卡点击：直接筛选，不打开详情
  const typeBtn = e.target.closest('[data-type]');
  if (typeBtn) {
    filterByType(typeBtn.dataset.type);
    return;
  }
  const card = e.target.closest('.card');
  if (card) openFromCard(card);
});

el.grid.addEventListener('keydown', (e) => {
  if (e.target.closest('[data-type]')) return;
  const card = e.target.closest('.card');
  if (card && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    openFromCard(card);
  }
});

el.grid.addEventListener('pointermove', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - r.left}px`);
  card.style.setProperty('--my', `${e.clientY - r.top}px`);
});

bindChips(el.typeRow, 'type', state.types, (v) => v);
bindChips(el.genRow, 'gen', state.gens, Number);

$('#sortSeg').addEventListener('click', (e) => {
  const btn = e.target.closest('.seg');
  if (!btn) return;
  state.sort = btn.dataset.sort;
  state.dir = SORT_DIR_DEFAULT[state.sort] ?? 1;
  $$('.seg', $('#sortSeg')).forEach((s) => s.classList.toggle('active', s === btn));
  updateDirBtn();
  applyFilters();
});

$('#sortDir').addEventListener('click', () => {
  state.dir *= -1;
  updateDirBtn();
  applyFilters({ keepScroll: true });
});

updateDirBtn();

/* 窄屏下搜索框仅剩图标宽度，占位文案退化为短提示，避免被截断 */
const qPlaceholderMQ = window.matchMedia('(max-width: 520px)');
function syncPlaceholder() {
  el.q.placeholder = qPlaceholderMQ.matches ? '搜索…' : '搜索名称、编号或属性…';
}
syncPlaceholder();
qPlaceholderMQ.addEventListener('change', syncPlaceholder);

let qTimer;
el.q.addEventListener('input', () => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => {
    const wasEmpty = !state.q.trim();
    state.q = el.q.value;
    applyFilters();
    // 用户在首屏输入时，主动把结果带到视野内
    if (wasEmpty && state.q.trim() && window.scrollY < 240) {
      const top = $('#toolbar').getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, 130);
});

el.q.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    el.q.value = '';
    state.q = '';
    applyFilters();
    el.q.blur();
  }
});

el.favBtn.addEventListener('click', () => {
  state.favOnly = !state.favOnly;
  syncFavCount();
  applyFilters({ forceScroll: state.favOnly });
});

$('#resetBtn').addEventListener('click', resetAll);
$('#emptyReset').addEventListener('click', resetAll);

function resetAll() {
  state.types.clear();
  state.gens.clear();
  state.q = '';
  state.favOnly = false;
  el.q.value = '';
  syncChips();
  syncFavCount();
  applyFilters();
}

$('#exploreBtn').addEventListener('click', () => {
  $('#toolbar').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

el.toTop.addEventListener('click', () => {
  el.toTop.classList.remove('is-launch');
  void el.toTop.offsetWidth;
  el.toTop.classList.add('is-launch');
  el.toTop.addEventListener('animationend', () => el.toTop.classList.remove('is-launch'), { once: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* 左上角 logo：点击时球体轻弹、一道高光扫过球面 */
const brandEl = document.querySelector('.brand');
let pbTimer = 0;
brandEl?.addEventListener('click', () => {
  brandEl.classList.remove('is-opening');
  void brandEl.offsetWidth;
  brandEl.classList.add('is-opening');
  clearTimeout(pbTimer);
  pbTimer = setTimeout(() => brandEl.classList.remove('is-opening'), 760);
});

function diceRoll(btn) {
  if (!btn) return;
  btn.classList.remove('is-rolling');
  void btn.offsetWidth;
  btn.classList.add('is-rolling');
  btn.addEventListener('animationend', () => btn.classList.remove('is-rolling'), { once: true });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let surpriseTimer = 0;

/* 卡片翻转：点选后先转一圈，再弹详情 */
const FLIP_MS = 600;
let flipTimer = 0;

function flipCard(card) {
  // 连点重放时先摘掉上一轮监听，避免累积
  if (card._flipDone) card.removeEventListener('animationend', card._flipDone);
  card.classList.remove('is-flip');
  void card.offsetWidth;
  card.classList.add('is-flip');
  // animationend 会从子元素冒泡上来，只认卡片自身的动画结束
  card._flipDone = (e) => {
    if (e.target !== card) return;
    card.removeEventListener('animationend', card._flipDone);
    card._flipDone = null;
    card.classList.remove('is-flip');
  };
  card.addEventListener('animationend', card._flipDone);
}

function openFromCard(card, forceId) {
  const id = Number(forceId || card.dataset.id);
  if (!id) return;
  clearTimeout(flipTimer);
  if (reduceMotion) { openDetail(id); return; }
  // 翻转期间先把分片拉下来，等动画结束再开抽屉就不会空等网络
  const b = Math.floor((id - 1) / 128);
  if (!bucketCache.has(b)) {
    bucketCache.set(b, fetch(`./data/p/${b}.json`).then((r) => r.json()));
  }
  flipCard(card);
  // 等卡片转到背面（约 40%）再滑出抽屉，两段动效不抢
  flipTimer = setTimeout(() => openDetail(id), Math.round(FLIP_MS * .4));
}

function surprise(e) {
  diceRoll(e?.currentTarget);
  const pool = state.view.length ? state.view : state.all;
  const p = pool[Math.floor(Math.random() * pool.length)];
  if (!p) return;
  setHero(p.id);
  // 大卡也跟着翻一圈，与点选网格卡片一致
  flipCard(el.heroPanel);
  // 让骰子翻滚可见，再打开详情，避免抽屉遮罩立刻糊掉动效
  clearTimeout(surpriseTimer);
  if (reduceMotion) {
    openDetail(p.id);
  } else {
    surpriseTimer = setTimeout(() => openDetail(p.id), 430);
  }
}
$('#surpriseBtn').addEventListener('click', surprise);
$('#surpriseBtn2').addEventListener('click', surprise);

el.heroPanel.addEventListener('click', (e) => {
  const typeBtn = e.target.closest('[data-type]');
  if (typeBtn) {
    filterByType(typeBtn.dataset.type);
    return;
  }
  const id = Number(el.heroPanel.dataset.id || 25);
  openFromCard(el.heroPanel, id);
});

el.scrim.addEventListener('click', () => closeDetail());
$('#closeBtn').addEventListener('click', () => closeDetail());

el.drawerScroll.addEventListener('click', (e) => {
  const cry = e.target.closest('[data-cry]');
  if (cry) {
    toggleCry(Number(cry.dataset.cry), cry);
    return;
  }
  const typeBtn = e.target.closest('[data-type]');
  if (typeBtn) {
    filterByType(typeBtn.dataset.type);
    return;
  }
  if (e.target.closest('[data-copy]')) {
    copyLink();
    return;
  }
  const goto = e.target.closest('[data-goto]');
  if (goto) {
    openDetail(Number(goto.dataset.goto));
    return;
  }
  const step = e.target.closest('[data-step]');
  if (step) {
    const next = state.detailId + Number(step.dataset.step);
    if (next >= 1 && next <= MAX_ID) openDetail(next);
  }
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    el.q.focus();
    el.q.select();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (e.key === 'Escape' && state.detailId) {
    closeDetail();
    return;
  }
  if (state.detailId && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    const next = state.detailId + (e.key === 'ArrowRight' ? 1 : -1);
    if (next >= 1 && next <= MAX_ID) openDetail(next);
  }
});

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  el.topbar.classList.toggle('stuck', y > 8);
  el.toTop.classList.toggle('show', y > 900);
}, { passive: true });

/* 首屏面板的轻微 3D 倾斜 */
el.heroPanel.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = el.heroPanel.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - .5;
  const py = (e.clientY - r.top) / r.height - .5;
  el.heroPanel.classList.add('tilting');
  el.heroPanel.style.transform = `perspective(1000px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-2px)`;
});
el.heroPanel.addEventListener('pointerleave', () => {
  el.heroPanel.classList.remove('tilting');
  el.heroPanel.style.transform = '';
});

function initHash() {
  const open = () => {
    const m = /^#(\d{1,4})$/.exec(location.hash);
    if (!m) {
      if (state.detailId) closeDetail();
      return;
    }
    const id = Number(m[1]);
    if (id >= 1 && id <= MAX_ID) openDetail(id, false);
  };
  window.addEventListener('hashchange', open);
  setTimeout(open, 300);
}

initTheme();
boot();
