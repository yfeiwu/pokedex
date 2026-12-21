/* ============================================================
   宝可梦全国图鉴 — 应用逻辑
   SPDX-License-Identifier: MIT · Copyright (c) 2026 yfeiwu
   本文件属代码部分，按 MIT 授权；立绘、叫声、数据见 NOTICE
   ============================================================ */

const art = (id, size = 't') => `assets/img/${size}/${id}.avif`;

const TYPES = {
  normal:  { zh: '一般', en: 'Normal', ja: 'ノーマル', c: '#8F948C' },
  fire:    { zh: '火', en: 'Fire', ja: 'ほのお', c: '#E2612A' },
  water:   { zh: '水', en: 'Water', ja: 'みず', c: '#3B8AE0' },
  electric: { zh: '电', en: 'Electric', ja: 'でんき', c: '#D2A411' },
  grass:   { zh: '草', en: 'Grass', ja: 'くさ', c: '#4C9A40' },
  ice:     { zh: '冰', en: 'Ice', ja: 'こおり', c: '#45A9B8' },
  fighting: { zh: '格斗', en: 'Fighting', ja: 'かくとう', c: '#BC3A2E' },
  poison:  { zh: '毒', en: 'Poison', ja: 'どく', c: '#95409C' },
  ground:  { zh: '地面', en: 'Ground', ja: 'じめん', c: '#AC8129' },
  flying:  { zh: '飞行', en: 'Flying', ja: 'ひこう', c: '#7383D6' },
  psychic: { zh: '超能力', en: 'Psychic', ja: 'エスパー', c: '#DB4472' },
  bug:     { zh: '虫', en: 'Bug', ja: 'むし', c: '#7E9420' },
  rock:    { zh: '岩石', en: 'Rock', ja: 'いわ', c: '#98822F' },
  ghost:   { zh: '幽灵', en: 'Ghost', ja: 'ゴースト', c: '#5A519A' },
  dragon:  { zh: '龙', en: 'Dragon', ja: 'ドラゴン', c: '#5540CB' },
  dark:    { zh: '恶', en: 'Dark', ja: 'あく', c: '#57503F' },
  steel:   { zh: '钢', en: 'Steel', ja: 'はがね', c: '#6F7E93' },
  fairy:   { zh: '妖精', en: 'Fairy', ja: 'フェアリー', c: '#C9689A' },
};

const GENS = {
  1: { zh: '关都', en: 'Kanto', ja: 'カントー' },
  2: { zh: '城都', en: 'Johto', ja: 'ジョウト' },
  3: { zh: '丰缘', en: 'Hoenn', ja: 'ホウエン' },
  4: { zh: '神奥', en: 'Sinnoh', ja: 'シンオウ' },
  5: { zh: '合众', en: 'Unova', ja: 'イッシュ' },
  6: { zh: '卡洛斯', en: 'Kalos', ja: 'カロス' },
  7: { zh: '阿罗拉', en: 'Alola', ja: 'アローラ' },
  8: { zh: '伽勒尔', en: 'Galar', ja: 'ガラル' },
  9: { zh: '帕底亚', en: 'Paldea', ja: 'パルデア' },
};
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
const STATS = {
  hp: { zh: '体力', en: 'HP', ja: 'HP' },
  attack: { zh: '攻击', en: 'Attack', ja: 'こうげき' },
  defense: { zh: '防御', en: 'Defense', ja: 'ぼうぎょ' },
  'special-attack': { zh: '特攻', en: 'Sp. Atk', ja: 'とくこう' },
  'special-defense': { zh: '特防', en: 'Sp. Def', ja: 'とくぼう' },
  speed: { zh: '速度', en: 'Speed', ja: 'すばやさ' },
};
const STATS_SHORT = {
  hp: { zh: 'HP', en: 'HP', ja: 'HP' },
  attack: { zh: '攻击', en: 'Atk', ja: '攻撃' },
  defense: { zh: '防御', en: 'Def', ja: '防御' },
  'special-attack': { zh: '特攻', en: 'SpA', ja: '特攻' },
  'special-defense': { zh: '特防', en: 'SpD', ja: '特防' },
  speed: { zh: '速度', en: 'Spe', ja: '素早さ' },
};
const STAT_MAX = 180;
const GROWTH = {
  slow: { zh: '慢', en: 'Slow', ja: '遅い' },
  medium: { zh: '中等', en: 'Medium', ja: 'ふつう' },
  fast: { zh: '快', en: 'Fast', ja: '速い' },
  'medium-slow': { zh: '较慢', en: 'Medium Slow', ja: 'やや遅い' },
  'slow-then-very-fast': { zh: '先慢后快', en: 'Erratic', ja: '遅い→とても速い' },
  'fast-then-very-slow': { zh: '先快后慢', en: 'Fluctuating', ja: '速い→とても遅い' },
};
const COLOR = {
  black: { zh: '黑色', en: 'Black', ja: '黒' }, blue: { zh: '蓝色', en: 'Blue', ja: '青' }, brown: { zh: '褐色', en: 'Brown', ja: '茶色' },
  gray: { zh: '灰色', en: 'Gray', ja: 'グレー' }, green: { zh: '绿色', en: 'Green', ja: '緑' }, pink: { zh: '粉色', en: 'Pink', ja: 'ピンク' },
  purple: { zh: '紫色', en: 'Purple', ja: '紫' }, red: { zh: '红色', en: 'Red', ja: '赤' }, white: { zh: '白色', en: 'White', ja: '白' },
  yellow: { zh: '黄色', en: 'Yellow', ja: '黄色' },
};
const EGG = {
  monster: { zh: '怪兽', en: 'Monster', ja: 'モンスター' }, water1: { zh: '水中1', en: 'Water 1', ja: '水中1' },
  bug: { zh: '虫', en: 'Bug', ja: '虫' }, flying: { zh: '飞行', en: 'Flying', ja: '飛行' },
  field: { zh: '陆上', en: 'Field', ja: '陸上' }, ground: { zh: '陆上', en: 'Field', ja: '陸上' },
  fairy: { zh: '妖精', en: 'Fairy', ja: '妖精' }, plant: { zh: '植物', en: 'Grass', ja: '植物' },
  grass: { zh: '植物', en: 'Grass', ja: '植物' }, humanlike: { zh: '人形', en: 'Human-Like', ja: '人型' },
  water3: { zh: '水中3', en: 'Water 3', ja: '水中3' }, mineral: { zh: '矿物', en: 'Mineral', ja: '鉱物' },
  amorphous: { zh: '不定形', en: 'Amorphous', ja: '不定形' }, water2: { zh: '水中2', en: 'Water 2', ja: '水中2' },
  ditto: { zh: '百变怪', en: 'Ditto', ja: 'メタモン' }, dragon: { zh: '龙', en: 'Dragon', ja: 'ドラゴン' },
  undiscovered: { zh: '未发现', en: 'Undiscovered', ja: '未発見' },
};
const HABITAT = {
  cave: { zh: '洞窟', en: 'Cave', ja: '洞窟' }, forest: { zh: '森林', en: 'Forest', ja: '森林' },
  grassland: { zh: '草原', en: 'Grassland', ja: '草原' }, mountain: { zh: '山地', en: 'Mountain', ja: '山岳' },
  rare: { zh: '稀有', en: 'Rare', ja: '希少' }, 'rough-terrain': { zh: '崎岖地带', en: 'Rough Terrain', ja: '荒地' },
  sea: { zh: '海洋', en: 'Sea', ja: '海' }, urban: { zh: '城市', en: 'Urban', ja: '都市' },
  'waters-edge': { zh: '水边', en: "Water's Edge", ja: '水辺' },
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

/* ---------- 国际化：中/英/日三语界面文案字典（数据层的三语字段在 data/ 中） ---------- */
const LANG_KEY = 'pokedex-lang';
function readLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'en' || v === 'ja' ? v : 'zh';
  } catch { return 'zh'; }
}
let lang = readLang();

const I18N = {
  zh: {
    docTitle: '宝可梦全国图鉴',
    docDesc: '覆盖第一至第九世代共 1025 只宝可梦的交互式图鉴：属性、种族值、特性、属性相性、进化链与中文图鉴描述，以液态玻璃界面呈现。',
    brandHome: '返回首页',
    brandSub: '图鉴大全',
    searchWide: '搜索名称、编号或属性…',
    searchShort: '搜索…',
    searchAria: '按名称、编号或属性搜索宝可梦',
    themeToLight: '切换为浅色主题',
    themeToDark: '切换为深色主题',
    langLabel: 'EN',
    langTitle: 'Switch to English',
    randomTitle: '随机遇见一只',
    random: '随机',
    favShort: '收藏',
    favTitle: '只看收藏',
    fav: '收藏',
    menuOpen: '更多操作',
    menuNav: '快捷操作',
    menuLang: '界面语言',
    menuTheme: '外观主题',
    themeDark: '深色',
    themeLight: '浅色',
    heroEyebrow: 'POKÉDEX · 宝可梦全国图鉴',
    heroTitle: '遇见每一只<br><span class="ink-gradient">宝可梦</span>',
    heroLede: '自关都至帕底亚，横跨九个世代。属性、种族值、特性与进化脉络，尽在本站之中。',
    explore: '开始探索',
    exploreShort: '探索',
    heroRandom: '随机一只',
    heroRandomShort: '随机',
    heroOpenAria: '查看详情',
    statPokemon: '收录宝可梦',
    statTypes: '属性类别',
    statGens: '世代',
    filterTypes: '属性',
    filterGens: '世代',
    filterSort: '排序',
    filterTypesAria: '按属性筛选',
    filterGensAria: '按世代筛选',
    sortId: '编号',
    sortTotal: '种族值',
    sortName: '名称',
    sortDirLabel: (desc) => (desc ? '倒序' : '正序'),
    sortDirAria: (desc) => `切换排序方向（当前${desc ? '倒序' : '正序'}）`,
    sortDirTitle: (desc) => `当前${desc ? '倒序' : '正序'}，点击切换为${desc ? '正序' : '倒序'}`,
    loadingResult: '正在载入图鉴…',
    reset: '清除筛选',
    emptyTitleDefault: '没有找到这只宝可梦',
    emptyDescDefault: '换一个名称、属性，或清除当前筛选条件试试。',
    emptyTitleNoFav: '还没有收藏',
    emptyDescNoFav: '在卡片右上角点击心形，把喜欢的宝可梦收进来。',
    emptyDescFavFiltered: '收藏中没有符合当前筛选的宝可梦，试试放宽条件。',
    loaderText: '调取图鉴数据…',
    footerCreditBefore: '数据来自 ',
    footerCreditAfter: ' · 宝可梦名称、图像与音频版权归 Nintendo / Creatures Inc. / GAME FREAK inc. 所有',
    footNoteBefore: '本站为非商业性质的资料整理与界面设计实验，与上述权利人无关联；项目源码以 MIT 许可托管于 ',
    footNoteAfter: '，素材不在许可范围内。',
    dataVersion: (day) => `数据版本 ${day}`,
    toTop: '回到顶部',
    closeDetail: '关闭详情',
    cardFav: '收藏',
    all: '全部',
    typeChipTitle: (name) => `筛选${name}属性`,
    errorLoad: '图鉴数据载入失败，请刷新页面重试。',
    resultLine: ({ n, avg, active, favOnly }) => `${active ? '筛选结果' : '全国图鉴'} <b>${n}</b> 只${favOnly ? '收藏' : '宝可梦'} · 平均种族值 <b>${avg}</b>`,
    resultEmpty: '没有匹配的宝可梦',
    resultNoFav: '收藏夹还是空的',
    cardAria: (p) => `${p.name}，${p.en}，编号 ${p.id}`,
    flavorBadge: '图鉴',
    flavorFallbackNote: (tag) => `${tag} · 暂无中文译文`,
    baseStatsHead: 'Base Stats · 种族值',
    totalHint: '总和',
    profileHead: 'Profile · 基本信息',
    genHint: (gen, name) => `第 ${gen} 世代${name ? ` · ${name}` : ''}`,
    matchupsHead: 'Matchups · 属性相性',
    matchupsHint: '受到攻击时',
    abilitiesHead: 'Abilities · 特性',
    evolutionHead: 'Evolution · 进化链',
    evoHint: '点击切换',
    noData: '暂无数据',
    prev: '上一只',
    next: '下一只',
    copyLink: '复制链接',
    copyLinkTitle: '复制这一只的链接',
    hiddenAbility: '隐藏特性',
    genderless: '无性别',
    maleOnly: '仅雄性',
    femaleOnly: '仅雌性',
    infoHeight: '身高',
    infoWeight: '体重',
    infoCapture: '捕获率',
    infoBaseExp: '基础经验',
    infoGrowth: '成长速度',
    infoGender: '性别比例',
    infoEgg: '蛋组',
    infoColor: '颜色',
    infoHabitat: '栖息地',
    unknown: '未知',
    legendary: '传说',
    mythical: '幻之宝可梦',
    cryPlay: '播放叫声',
    cryStop: '停止叫声',
    toastCopied: '链接已复制',
    mu4: '受到 4 倍伤害',
    mu2: '受到 2 倍伤害',
    muHalf: '受到 1/2 伤害',
    muQuarter: '受到 1/4 伤害',
    muZero: '完全免疫',
  },
  en: {
    docTitle: 'Pokémon National Pokédex',
    docDesc: 'An interactive Pokédex covering all 1025 Pokémon from Generations 1–9: types, base stats, abilities, type matchups, evolution chains and descriptions, presented in a liquid-glass interface.',
    brandHome: 'Back to home',
    brandSub: 'National Dex',
    searchWide: 'Search name, number or type…',
    searchShort: 'Search…',
    searchAria: 'Search Pokémon by name, number or type',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    langLabel: 'JA',
    langTitle: 'Switch to Japanese',
    randomTitle: 'Meet a random Pokémon',
    random: 'Rand',
    favShort: 'Favs',
    favTitle: 'Show favorites only',
    fav: 'Favorites',
    menuOpen: 'More actions',
    menuNav: 'Quick actions',
    menuLang: 'Language',
    menuTheme: 'Appearance',
    themeDark: 'Dark',
    themeLight: 'Light',
    heroEyebrow: 'POKÉDEX · POKÉMON NATIONAL DEX',
    heroTitle: 'Meet every<br><span class="ink-gradient">Pokémon</span>',
    heroLede: 'Kanto to Paldea, nine generations — types, stats, abilities, evolutions, all in one place.',
    explore: 'Start exploring',
    exploreShort: 'Explore',
    heroRandom: 'Surprise me',
    heroRandomShort: 'Random',
    heroOpenAria: 'View details',
    statPokemon: 'Pokémon',
    statTypes: 'Types',
    statGens: 'Generations',
    filterTypes: 'Types',
    filterGens: 'Generations',
    filterSort: 'Sort',
    filterTypesAria: 'Filter by type',
    filterGensAria: 'Filter by generation',
    sortId: 'No.',
    sortTotal: 'Total',
    sortName: 'Name',
    sortDirLabel: (desc) => (desc ? 'Desc' : 'Asc'),
    sortDirAria: (desc) => `Toggle sort direction (currently ${desc ? 'descending' : 'ascending'})`,
    sortDirTitle: (desc) => `Currently ${desc ? 'descending' : 'ascending'}; click to switch to ${desc ? 'ascending' : 'descending'}`,
    loadingResult: 'Loading Pokédex…',
    reset: 'Clear filters',
    emptyTitleDefault: 'No Pokémon found',
    emptyDescDefault: 'Try a different name or type, or clear the current filters.',
    emptyTitleNoFav: 'No favorites yet',
    emptyDescNoFav: 'Click the heart on a card to save Pokémon here.',
    emptyDescFavFiltered: 'No favorites match the current filters. Try broadening them.',
    loaderText: 'Loading Pokédex data…',
    footerCreditBefore: 'Data from ',
    footerCreditAfter: ' · Pokémon names, images and audio © Nintendo / Creatures Inc. / GAME FREAK inc.',
    footNoteBefore: 'This site is a non-commercial reference and interface design experiment, unaffiliated with the rights holders above; source code is licensed under MIT on ',
    footNoteAfter: ' (assets are not covered). ',
    dataVersion: (day) => `Data version ${day}`,
    toTop: 'Back to top',
    closeDetail: 'Close details',
    cardFav: 'Favorite',
    all: 'All',
    typeChipTitle: (name) => `Filter by ${name} type`,
    errorLoad: 'Failed to load Pokédex data. Please refresh and try again.',
    resultLine: ({ n, avg, active, favOnly }) => `${active ? 'Filtered' : 'National Dex'}: <b>${n}</b> ${favOnly ? 'favorite' : 'Pokémon'} · Avg. base total <b>${avg}</b>`,
    resultEmpty: 'No matching Pokémon',
    resultNoFav: 'Your favorites list is empty',
    cardAria: (p) => `${p.en}, ${p.name}, No. ${p.id}`,
    flavorBadge: 'Dex',
    flavorFallbackNote: (tag) => `${tag} · no translation available`,
    baseStatsHead: 'Base Stats',
    totalHint: 'Total',
    profileHead: 'Profile',
    genHint: (gen, name) => `Gen ${gen}${name ? ` · ${name}` : ''}`,
    matchupsHead: 'Type Matchups',
    matchupsHint: 'When attacked',
    abilitiesHead: 'Abilities',
    evolutionHead: 'Evolution',
    evoHint: 'Click to switch',
    noData: 'No data',
    prev: 'Previous',
    next: 'Next',
    copyLink: 'Copy link',
    copyLinkTitle: 'Copy the link to this Pokémon',
    hiddenAbility: 'Hidden Ability',
    genderless: 'Genderless',
    maleOnly: 'Male only',
    femaleOnly: 'Female only',
    infoHeight: 'Height',
    infoWeight: 'Weight',
    infoCapture: 'Capture rate',
    infoBaseExp: 'Base EXP',
    infoGrowth: 'Growth rate',
    infoGender: 'Gender ratio',
    infoEgg: 'Egg groups',
    infoColor: 'Color',
    infoHabitat: 'Habitat',
    unknown: 'Unknown',
    legendary: 'Legendary',
    mythical: 'Mythical',
    cryPlay: 'Play cry',
    cryStop: 'Stop cry',
    toastCopied: 'Link copied',
    mu4: 'Takes 4× damage',
    mu2: 'Takes 2× damage',
    muHalf: 'Takes 1/2× damage',
    muQuarter: 'Takes 1/4× damage',
    muZero: 'Immune (0× damage)',
  },
  ja: {
    docTitle: 'ポケモン全国図鑑',
    docDesc: '第1世代から第9世代までの全1025匹のポケモンを収録したインタラクティブ図鑑。タイプ、種族値、とくせい、タイプ相性、進化チェーン、図鑑説明をリキッドグラス調のUIで紹介します。',
    brandHome: 'ホームに戻る',
    brandSub: '全国図鑑',
    searchWide: '名前・番号・タイプで検索…',
    searchShort: '検索…',
    searchAria: '名前・番号・タイプでポケモンを検索',
    themeToLight: 'ライトテーマに切り替え',
    themeToDark: 'ダークテーマに切り替え',
    langLabel: 'ZH',
    langTitle: '中国語に切り替え',
    randomTitle: 'ランダムに1匹表示',
    random: '乱択',
    favShort: 'お気に',
    favTitle: 'お気に入りのみ表示',
    fav: 'お気に入り',
    menuOpen: 'その他の操作',
    menuNav: 'クイック操作',
    menuLang: '表示言語',
    menuTheme: '外観テーマ',
    themeDark: 'ダーク',
    themeLight: 'ライト',
    heroEyebrow: 'POKÉDEX · ポケモン全国図鑑',
    heroTitle: 'すべての<br><span class="ink-gradient">ポケモン</span>に出会う',
    heroLede: 'カントーからパルデアまで、全9世代。タイプ・種族値・とくせい・進化をこの1冊に。',
    explore: '探索をはじめる',
    exploreShort: '探索',
    heroRandom: 'ランダムに1匹',
    heroRandomShort: '乱択',
    heroOpenAria: '詳細を見る',
    statPokemon: '収録ポケモン',
    statTypes: 'タイプ',
    statGens: '世代',
    filterTypes: 'タイプ',
    filterGens: '世代',
    filterSort: '並び替え',
    filterTypesAria: 'タイプで絞り込み',
    filterGensAria: '世代で絞り込み',
    sortId: '番号',
    sortTotal: '種族値',
    sortName: '名前',
    sortDirLabel: (desc) => (desc ? '降順' : '昇順'),
    sortDirAria: (desc) => `並び順を切り替え（現在${desc ? '降順' : '昇順'}）`,
    sortDirTitle: (desc) => `現在${desc ? '降順' : '昇順'}。クリックで${desc ? '昇順' : '降順'}に切り替え`,
    loadingResult: '図鑑を読み込み中…',
    reset: 'フィルターを解除',
    emptyTitleDefault: 'ポケモンが見つかりません',
    emptyDescDefault: '名前やタイプを変えるか、フィルターを解除してみてください。',
    emptyTitleNoFav: 'お気に入りはまだありません',
    emptyDescNoFav: 'カード右上のハートを押すと、お気に入りに追加できます。',
    emptyDescFavFiltered: 'お気に入りの中に条件に合うポケモンがいません。条件を広げてみてください。',
    loaderText: '図鑑データを取得中…',
    footerCreditBefore: 'データ提供：',
    footerCreditAfter: ' · ポケモンの名前・画像・音声の著作権は Nintendo / Creatures Inc. / GAME FREAK inc. に帰属します',
    footNoteBefore: '本サイトは非営利の資料整理とUIデザインの実験であり、上記の権利者とは無関係です。ソースコードは MIT ライセンスで公開しています：',
    footNoteAfter: '（素材はライセンス対象外です）。',
    dataVersion: (day) => `データ更新日 ${day}`,
    toTop: 'トップへ戻る',
    closeDetail: '詳細を閉じる',
    cardFav: 'お気に入り',
    all: 'すべて',
    typeChipTitle: (name) => `${name}タイプで絞り込み`,
    errorLoad: '図鑑データの読み込みに失敗しました。ページを再読み込みしてください。',
    resultLine: ({ n, avg, active, favOnly }) => `${active ? '絞り込み結果' : '全国図鑑'} <b>${n}</b> 匹${favOnly ? 'のお気に入り' : 'のポケモン'} · 平均種族値 <b>${avg}</b>`,
    resultEmpty: '条件に合うポケモンがいません',
    resultNoFav: 'お気に入りはまだ空です',
    cardAria: (p) => `${p.ja || p.name}、${p.en}、No.${p.id}`,
    flavorBadge: '図鑑',
    flavorFallbackNote: (tag) => `${tag} · 日本語訳なし`,
    baseStatsHead: 'Base Stats · 種族値',
    totalHint: '合計',
    profileHead: 'Profile · 基本情報',
    genHint: (gen, name) => `第${gen}世代${name ? ` · ${name}` : ''}`,
    matchupsHead: 'Matchups · タイプ相性',
    matchupsHint: '攻撃を受けたとき',
    abilitiesHead: 'Abilities · とくせい',
    evolutionHead: 'Evolution · 進化チェーン',
    evoHint: 'クリックで切替',
    noData: 'データなし',
    prev: '前の1匹',
    next: '次の1匹',
    copyLink: 'リンクをコピー',
    copyLinkTitle: 'このポケモンのリンクをコピー',
    hiddenAbility: '隠れとくせい',
    genderless: '性別なし',
    maleOnly: 'オスのみ',
    femaleOnly: 'メスのみ',
    infoHeight: '高さ',
    infoWeight: '重さ',
    infoCapture: '捕獲率',
    infoBaseExp: '基礎経験値',
    infoGrowth: '成長速度',
    infoGender: '性別比',
    infoEgg: 'タマゴグループ',
    infoColor: '色',
    infoHabitat: '生息地',
    unknown: '不明',
    legendary: '伝説のポケモン',
    mythical: '幻のポケモン',
    cryPlay: '鳴き声を再生',
    cryStop: '鳴き声を停止',
    toastCopied: 'リンクをコピーしました',
    mu4: '4倍のダメージを受ける',
    mu2: '2倍のダメージを受ける',
    muHalf: '1/2倍のダメージを受ける',
    muQuarter: '1/4倍のダメージを受ける',
    muZero: 'ダメージを受けない（0倍）',
  },
};

const t = (key) => {
  const v = I18N[lang]?.[key] ?? I18N.zh[key];
  return typeof v === 'function' ? v() : v ?? key;
};
const tx = (key, ...args) => {
  const v = I18N[lang]?.[key] ?? I18N.zh[key];
  return typeof v === 'function' ? v(...args) : v ?? key;
};
const humanize = (s) => String(s || '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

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
  [4, '4×', 'mu4'],
  [2, '2×', 'mu2'],
  [.5, '1/2×', 'muHalf'],
  [.25, '1/4×', 'muQuarter'],
  [0, '0×', 'muZero'],
];

function formatCond(d) {
  if (!d) return null;
  const ja = lang === 'ja';
  const en = lang === 'en';
  const L = (zh, eng, jp) => (ja ? jp : en ? eng : zh);
  const bits = [];
  const itemName = (n) => L(ITEM_ZH[n] || n.replace(/-/g, ' '), humanize(n), humanize(n));
  const moveName = (n) => L(MOVE_ZH[n] || n.replace(/-/g, ' '), humanize(n), humanize(n));
  const locName = (n) => L(LOC_ZH[n] || n.replace(/-/g, ' '), humanize(n), humanize(n));
  const speciesName = (slug) => {
    const sp = state.bySlug.get(slug);
    return sp ? L(sp.name, sp.en, sp.ja || humanize(slug)) : humanize(slug);
  };
  if (d.min_level) bits.push(`Lv.${d.min_level}`);
  if (d.item) bits.push(L(`使用${itemName(d.item.name)}`, `Use ${itemName(d.item.name)}`, `${itemName(d.item.name)}を使用`));
  if (d.trigger?.name === 'trade') {
    const partner = d.trade_species ? speciesName(d.trade_species.name) : null;
    bits.push(partner
      ? L(`与${partner}交换`, `Trade with ${partner}`, `${partner}と通信交換`)
      : L('通信交换', 'Trade', '通信交換'));
  }
  if (d.held_item) bits.push(L(`携带${itemName(d.held_item.name)}`, `Hold ${itemName(d.held_item.name)}`, `${itemName(d.held_item.name)}を持たせる`));
  if (d.known_move) bits.push(L(`学会${moveName(d.known_move.name)}`, `Know ${moveName(d.known_move.name)}`, `${moveName(d.known_move.name)}を覚える`));
  if (d.known_move_type) {
    const tn = typeName(d.known_move_type.name);
    bits.push(L(`学会${tn}属性招式`, `Know a ${tn}-type move`, `${tn}タイプの技を覚える`));
  }
  if (d.location) bits.push(L(`在${locName(d.location.name)}`, `At ${locName(d.location.name)}`, `${locName(d.location.name)}で`));
  if (d.min_happiness) bits.push(L(`亲密度 ${d.min_happiness}`, `Friendship ${d.min_happiness}`, `なつき度 ${d.min_happiness}`));
  if (d.min_affection) bits.push(L(`友好度 ${d.min_affection}`, `Affection ${d.min_affection}`, `なかよし度 ${d.min_affection}`));
  if (d.min_beauty) bits.push(L(`美丽度 ${d.min_beauty}`, `Beauty ${d.min_beauty}`, `うつくしさ ${d.min_beauty}`));
  if (d.time_of_day) {
    const tdd = d.time_of_day;
    const day = tdd === 'day';
    const night = tdd === 'night';
    bits.push(ja ? (day ? '昼' : night ? '夜' : tdd) : en ? (day ? 'Daytime' : night ? 'Nighttime' : tdd) : (day ? '白天' : night ? '夜晚' : tdd));
  }
  if (d.rain || d.needs_overworld_rain) bits.push(L('下雨时', 'While raining', '雨のとき'));
  if (d.upside_down || d.turn_upside_down) bits.push(L('倒置主机', 'Upside-down console', '本体を逆さまにする'));
  if (d.gender === 1) bits.push(L('雌性', 'Female', 'メス'));
  if (d.gender === 2) bits.push(L('雄性', 'Male', 'オス'));
  if (d.relative_physical_stats === 1) bits.push(L('攻击 > 防御', 'Attack > Defense', 'こうげき > ぼうぎょ'));
  if (d.relative_physical_stats === 0) bits.push(L('攻击 = 防御', 'Attack = Defense', 'こうげき = ぼうぎょ'));
  if (d.relative_physical_stats === -1) bits.push(L('攻击 < 防御', 'Attack < Defense', 'こうげき < ぼうぎょ'));
  if (d.party_species) {
    const mate = speciesName(d.party_species.name);
    bits.push(L(`队伍中有${mate}`, `With ${mate} in the party`, `手持ちに${mate}がいる`));
  }
  if (d.party_type) {
    const tn = typeName(d.party_type.name);
    bits.push(L(`队伍有${tn}属性`, `With a ${tn}-type in the party`, `手持ちに${tn}タイプがいる`));
  }
  if (d.min_steps) bits.push(L(`走 ${d.min_steps} 步`, `Walk ${d.min_steps} steps`, `${d.min_steps}歩歩く`));
  if (d.min_damage_taken) bits.push(L(`承受 ${d.min_damage_taken} 伤害`, `Take ${d.min_damage_taken} damage`, `${d.min_damage_taken}ダメージを受ける`));
  return bits.join(' · ') || null;
}

const PAGE = 60;
const MAX_ID = 1025;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const typeName = (t) => TYPES[t]?.[lang] ?? TYPES[t]?.zh ?? t;
const typeColor = (t) => TYPES[t]?.c ?? '#8FA0BF';
const genName = (g) => GENS[g]?.[lang] ?? '';
const pad = (n) => String(n).padStart(3, '0');
// 列表项用 ja，详情记录用 nameJa；其他语言主名/副名规则保持一致
const nameOf = (p) => (lang === 'ja' ? (p.ja || p.nameJa || p.name) : lang === 'en' ? (p.en || p.nameEn) : p.name);
const altNameOf = (p) => (lang === 'en' ? p.name : (p.en || p.nameEn || ''));

const state = {
  all: [],
  byId: new Map(),
  bySlug: new Map(),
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
  detailP: null,
  heroId: 25,
  dataDay: '',
};

// 各排序字段的自然方向：编号正序、种族值倒序（强到弱）、名称正序
const SORT_DIR_DEFAULT = { id: 1, total: -1, name: 1 };

function updateDirBtn() {
  const btn = el.sortDir;
  if (!btn) return;
  const desc = state.dir < 0;
  btn.classList.toggle('is-desc', desc);
  const text = btn.querySelector('.dir-text');
  if (text) text.textContent = tx('sortDirLabel', desc);
  btn.setAttribute('aria-label', tx('sortDirAria', desc));
  btn.title = tx('sortDirTitle', desc);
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
  themeState: $('#themeState'),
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
  const label = theme === 'dark' ? t('themeToLight') : t('themeToDark');
  el.themeBtn.setAttribute('aria-label', label);
  el.themeBtn.setAttribute('title', label);
  if (el.themeState) el.themeState.textContent = theme === 'dark' ? t('themeDark') : t('themeLight');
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
    el.resultText.textContent = t('errorLoad');
    return;
  }

  state.all = list;
  state.byId = new Map(list.map((p) => [p.id, p]));
  state.bySlug = new Map(list.map((p) => [p.slug, p]));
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
      state.dataDay = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
      renderDataMeta();
    })
    .catch(() => {});
}

function renderDataMeta() {
  const node = $('#dataMeta');
  if (node && state.dataDay) node.textContent = tx('dataVersion', state.dataDay);
}

/* ---------- 筛选器 ---------- */
function buildFilters() {
  fillChips(el.typeRow, 'type', Object.entries(TYPES).map(([k, v]) => [k, v[lang], v.c]));
  fillChips(el.genRow, 'gen', Object.entries(GENS).map(([k, v]) => [k, `${k} · ${v[lang]}`, GEN_COLORS[k]]));
}

function fillChips(row, key, items) {
  row.innerHTML =
    `<button class="chip active" data-${key}="__all" style="--tc:#8F948C">${t('all')}</button>` +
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
          (p.ja || '').toLowerCase().includes(q) ||
          p.slug.includes(q) ||
          p.types.some((t) => {
            const info = TYPES[t];
            return info
              ? info.zh.includes(q) || info.en.toLowerCase().includes(q) || (info.ja || '').includes(q) || typeName(t).toLowerCase().includes(q)
              : false;
          }) ||
          (qNum && p.id === Number(qNum[1]));
        if (!hit) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const d = state.dir;
      if (state.sort === 'total') return (a.total - b.total) * d || a.id - b.id;
      if (state.sort === 'name') {
        if (lang === 'en') return (a.en.localeCompare(b.en, 'en') * d) || a.id - b.id;
        if (lang === 'ja') return ((a.ja || a.name).localeCompare(b.ja || b.name, 'ja') * d) || a.id - b.id;
        return (a.name.localeCompare(b.name, 'zh-CN') * d) || a.id - b.id;
      }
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
    node.setAttribute('aria-label', tx('cardAria', p));

    const primary = nameOf(p);
    const secondary = altNameOf(p);

    node.querySelector('.dex-no').textContent = '#' + pad(p.id);

    const img = node.querySelector('img');
    img.src = art(p.id, 't');
    img.alt = primary;
    img.addEventListener('error', () => {
      img.remove();
      node.querySelector('.card-visual').classList.add('no-img');
    }, { once: true });

    node.querySelector('.card-name').textContent = primary;
    node.querySelector('.card-en').textContent = secondary;
    node.querySelector('.type-chips').innerHTML = p.types
      .map((t) => `<button type="button" class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="${tx('typeChipTitle', typeName(t))}">${typeName(t)}</button>`)
      .join('');

    const fav = node.querySelector('.fav-toggle');
    fav.setAttribute('aria-label', t('cardFav'));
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
    ? tx('resultLine', { n, avg, active, favOnly: state.favOnly })
    : noFav
      ? t('resultNoFav')
      : t('resultEmpty');
  el.resetBtn.hidden = !active;
  el.empty.hidden = n > 0;
  el.sentinel.style.display = n > 0 ? '' : 'none';
  if (n === 0) {
    el.loader.hidden = true;
    el.emptyTitle.textContent = noFav ? t('emptyTitleNoFav') : t('emptyTitleDefault');
    el.emptyDesc.textContent = noFav
      ? t('emptyDescNoFav')
      : state.favOnly
        ? t('emptyDescFavFiltered')
        : t('emptyDescDefault');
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
  el.favBtn.classList.toggle('is-empty', state.favs.size === 0);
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
  state.heroId = id;
  const tc = typeColor(p.types[0]);
  el.heroPanel.style.setProperty('--tc', tc);
  $('#heroNo').textContent = '#' + pad(p.id);
  const primary = nameOf(p);
  $('#heroName').textContent = primary;
  $('#heroEn').textContent = altNameOf(p);
  const img = $('#heroImg');
  img.src = art(p.id, 'f');
  img.alt = primary;
  $('#heroTypes').innerHTML = p.types
    .map((t) => `<button type="button" class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="${tx('typeChipTitle', typeName(t))}">${typeName(t)}</button>`)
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
/* 滚动时把名字与叫声按钮吸附在抽屉顶部 */
function syncDetailSticky() {
  const title = el.drawerScroll.querySelector('.detail-title');
  const hero = el.drawerScroll.querySelector('.detail-hero');
  if (!title || !hero) return;
  // sticky 元素的 offsetTop 会随吸附位置变化，改用头部高度作为阈值
  title.classList.toggle('is-stuck', el.drawerScroll.scrollTop > hero.offsetHeight);
}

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
  state.detailP = p;
  const tc = typeColor(p.types[0]);
  document.body.style.setProperty('--tone', tc);
  el.drawer.style.setProperty('--tc', tc);
  el.drawerScroll.style.setProperty('--tc', tc);

  el.drawer.hidden = false;  el.scrim.hidden = false;
  el.drawerScroll.innerHTML = detailHtml(p);
  el.drawerScroll.scrollTop = 0;
  syncDetailSticky();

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
  state.detailP = null;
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
    cryBtn.setAttribute('aria-label', t('cryPlay'));
    cryBtn.setAttribute('title', t('cryPlay'));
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
  btn.setAttribute('aria-label', t('cryStop'));
  btn.removeAttribute('title');
  const pending = cryAudio.play();
  if (pending && typeof pending.catch === 'function') {
    pending.catch(() => { if (cryBtn === btn) stopCry(); });
  }
}

function cryButton(id) {
  return `<button class="cry-btn" type="button" data-cry="${id}" aria-label="${t('cryPlay')}" aria-pressed="false" title="${t('cryPlay')}">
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

/* 种族值雷达图：六边形，顶角为 HP，顺时针依次为攻击、防御、特攻、特防、速度 */
function radarSvg(p) {
  const cx = 110, cy = 110, R = 64, LR = 86;
  const n = p.stats.length || 6;
  const angle = (i) => (-90 + i * (360 / n)) * Math.PI / 180;
  const point = (i, r) => {
    const a = angle(i);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const poly = (r) => p.stats
    .map((_, i) => point(i, r).map((v) => v.toFixed(2)).join(','))
    .join(' ');
  const rings = [1, 2 / 3, 1 / 3]
    .map((f, i) => `<polygon class="radar-ring${i === 0 ? ' is-outer' : ''}" points="${poly(R * f)}"/>`)
    .join('');
  const spokes = p.stats.map((_, i) => {
    const [x, y] = point(i, R);
    return `<line class="radar-spoke" x1="${cx}" y1="${cy}" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}"/>`;
  }).join('');
  const ratios = p.stats.map((s) => Math.max(0, Math.min(s.v, STAT_MAX)) / STAT_MAX);
  const area = ratios.map((v, i) => point(i, R * v).map((x) => x.toFixed(2)).join(',')).join(' ');
  const dots = ratios.map((v, i) => {
    const [x, y] = point(i, R * v);
    return `<circle class="radar-dot" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.3"/>`;
  }).join('');
  const labels = p.stats.map((s, i) => {
    const [x, y] = point(i, LR);
    const cos = Math.cos(angle(i));
    const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
    const dx = anchor === 'start' ? 1.5 : anchor === 'end' ? -1.5 : 0;
    const label = STATS_SHORT[s.k]?.[lang] || STATS[s.k]?.[lang] || s.k;
    return `<text class="radar-label" x="${(x + dx).toFixed(2)}" y="${y.toFixed(2)}" dy="0.35em" text-anchor="${anchor}">${label}</text>`;
  }).join('');
  const summary = p.stats.map((s) => `${STATS[s.k]?.[lang] || s.k} ${s.v}`).join(' · ');
  return `<svg class="radar" viewBox="0 0 220 220" role="img" aria-label="${t('baseStatsHead')}: ${summary}">
      <g class="radar-grid">${rings}${spokes}</g>
      <g class="radar-shape">
        <polygon class="radar-area" points="${area}"/>
        ${dots}
      </g>
      <g class="radar-labels" aria-hidden="true">${labels}</g>
    </svg>`;
}

function detailHtml(p) {
  const tc = typeColor(p.types[0]);
  const evo = evoData && p.chainId ? evoData[p.chainId] : null;
  const maxStat = STAT_MAX;

  const statsHtml = p.stats.map((s) => `
    <div class="stat-row">
      <span class="k">${STATS[s.k]?.[lang] || s.k}</span>
      <span class="bar"><i data-w="${Math.min(100, (s.v / maxStat) * 100).toFixed(1)}"></i></span>
      <span class="v">${s.v}</span>
    </div>`).join('');

  const male = ((8 - p.genderRate) / 8 * 100);
  const female = (p.genderRate / 8 * 100);
  const fmt = (v) => (Number.isInteger(v) ? v : v.toFixed(1));
  const gender = p.genderRate === -1
    ? t('genderless')
    : p.genderRate === 0
      ? t('maleOnly')
      : p.genderRate === 8
        ? t('femaleOnly')
        : `${fmt(male)}%${sexIco('m')}<span class="g-sep">/</span>${fmt(female)}%${sexIco('f')}`;

  const info = [
    [t('infoHeight'), `${(p.height / 10).toFixed(1)}<small>m</small>`],
    [t('infoWeight'), `${(p.weight / 10).toFixed(1)}<small>kg</small>`],
    [t('infoCapture'), `${p.captureRate}<small>/255</small>`],
    [t('infoBaseExp'), `${p.baseExp ?? '—'}`],
    [t('infoGrowth'), GROWTH[p.growthRate]?.[lang] || p.growthRate || '—'],
    [t('infoGender'), gender, 'is-gender'],
    [t('infoEgg'), p.eggGroups.map((g) => EGG[g]?.[lang] || g).join(' / ') || '—'],
    [t('infoColor'), COLOR[p.color]?.[lang] || '—'],
    p.habitat ? [t('infoHabitat'), HABITAT[p.habitat]?.[lang] || t('unknown')] : null,
  ].filter(Boolean).map(([k, v, cls]) => `<div class="info-cell"><span class="k">${k}</span><span class="v${cls ? ` ${cls}` : ''}">${v}</span></div>`).join('');

  const abilities = p.abilities.map((a, i) => `
    <div class="ability">
      <span class="num">0${i + 1}</span>
      <span class="name">${lang === 'en' ? humanize(a.slug) : lang === 'ja' ? (a.nameJa || humanize(a.slug)) : a.name}</span>
      ${a.hidden ? `<span class="tag">${t('hiddenAbility')}</span>` : ''}
      <span class="slug">${a.slug}</span>
    </div>`).join('');

  const flavorOrder = {
    zh: [['flavorZh', null], ['flavorEn', 'EN'], ['flavorJa', 'JA']],
    en: [['flavorEn', null], ['flavorZh', 'ZH'], ['flavorJa', 'JA']],
    ja: [['flavorJa', null], ['flavorEn', 'EN'], ['flavorZh', 'ZH']],
  }[lang];
  let flavor = null;
  for (const [key, tag] of flavorOrder) {
    if (p[key]) { flavor = { text: p[key], lang: tag }; break; }
  }

  const mu = matchups(p.types);
  const muHtml = MU_GROUPS
    .filter(([m]) => mu.has(m))
    .map(([m, label, noteKey]) => {
      const tone = m >= 2 ? 'weak' : m === 0 ? 'none' : 'safe';
      const chips = mu.get(m)
        .map((ty) => `<button type="button" class="type-chip type-chip--action" data-type="${ty}" style="--tc:${typeColor(ty)}" title="${tx('typeChipTitle', typeName(ty))}">${typeName(ty)}</button>`)
        .join('');
      return `<div class="mu-row"><span class="mu-label is-${tone}" title="${t(noteKey)}">${label}</span><div class="mu-chips">${chips}</div></div>`;
    }).join('');

  const primaryName = nameOf(p);
  const secondaryName = altNameOf(p);
  const tertiaryName = lang === 'ja' ? p.name : p.nameJa;
  const genus = lang === 'ja'
    ? (p.genusJa || p.genusZh || p.genusEn)
    : lang === 'en'
      ? (p.genusEn || p.genusZh)
      : (p.genusZh || p.genusEn);

  return `
  <div class="detail-hero" style="--tc:${tc}">
    <div class="detail-no">NATIONAL DEX · #${pad(p.id)}</div>
    <div class="detail-visual">
      <span class="detail-watermark">${pad(p.id)}</span>
      <img src="${art(p.id, 'f')}" alt="${primaryName}">
    </div>
  </div>

  <div class="detail-title" style="--tc:${tc}">
    <div class="detail-name">
      <h2 id="dName">${primaryName}</h2>
      ${cryButton(p.id)}
    </div>
  </div>

  <div class="detail-meta" style="--tc:${tc}">
    <div class="detail-sub">
      <span class="detail-en">${secondaryName}</span>
      <span class="detail-sep"></span>
      <span class="detail-ja">${tertiaryName || ''}</span>
      ${genus ? `<span class="detail-genus">${genus}</span>` : ''}
      ${p.legendary ? `<span class="detail-genus">${t('legendary')}</span>` : ''}
      ${p.mythical ? `<span class="detail-genus">${t('mythical')}</span>` : ''}
    </div>
    <div class="detail-types">
      ${p.types.map((t) => `<button class="type-chip type-chip--action" data-type="${t}" style="--tc:${typeColor(t)}" title="${tx('typeChipTitle', typeName(t))}">${typeName(t)}</button>`).join('')}
    </div>
  </div>

  ${flavor ? `<p class="flavor${flavor.lang ? ' is-en' : ''}" style="--tc:${tc}"><span class="flavor-badge">${t('flavorBadge')}</span>${flavor.text}${flavor.lang ? `<span class="flavor-lang">${tx('flavorFallbackNote', flavor.lang)}</span>` : ''}</p>` : ''}

  <section class="detail-section">
    <div class="section-head">
      <h3>${t('baseStatsHead')}</h3>
      <span class="hint">${t('totalHint')} <b>${p.total}</b></span>
    </div>
    <div class="stats-layout">
      <div class="stat-rows">${statsHtml}</div>
      <div class="stat-radar">${radarSvg(p)}</div>
    </div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>${t('profileHead')}</h3><span class="hint">${tx('genHint', p.gen, genName(p.gen))}</span></div>
    <div class="info-grid">${info}</div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>${t('matchupsHead')}</h3><span class="hint">${t('matchupsHint')}</span></div>
    <div class="matchup">${muHtml}</div>
  </section>

  <section class="detail-section">
    <div class="section-head"><h3>${t('abilitiesHead')}</h3></div>
    <div class="ability-list">${abilities || `<p class="hint">${t('noData')}</p>`}</div>
  </section>

  ${evo ? `
  <section class="detail-section">
    <div class="section-head"><h3>${t('evolutionHead')}</h3><span class="hint">${t('evoHint')}</span></div>
    <div class="evo-track">${evoTree(evo, p.id)}</div>
  </section>` : ''}

  <div class="detail-nav">
    <button class="nav-btn" data-step="-1" ${p.id <= 1 ? 'disabled' : ''}>
      <svg viewBox="0 0 24 24" class="ico"><path d="M15 6l-6 6 6 6"/></svg> ${t('prev')}
    </button>
    <button class="nav-btn" data-copy title="${t('copyLinkTitle')}">
      <svg viewBox="0 0 24 24" class="ico"><path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/></svg> ${t('copyLink')}
    </button>
    <button class="nav-btn" data-step="1" ${p.id >= MAX_ID ? 'disabled' : ''}>
      ${t('next')} <svg viewBox="0 0 24 24" class="ico"><path d="M9 6l6 6-6 6"/></svg>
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
  const label = lang === 'en'
    ? (sp?.en || humanize(n.name))
    : lang === 'ja'
      ? (sp?.ja || humanize(n.name))
      : (sp?.name || n.zh || n.name);
  return `<button class="evo-node ${n.id === currentId ? 'current' : ''}" data-goto="${n.id}" style="--tc:${tc}">
    <img src="${art(n.id, 't')}" alt="${label}" loading="lazy">
    <span>${label}</span>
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
  toast(t('toastCopied'));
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
  el.q.placeholder = qPlaceholderMQ.matches ? t('searchShort') : t('searchWide');
  el.q.setAttribute('aria-label', t('searchAria'));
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
['#surpriseBtn', '#surpriseBtnQuick', '#surpriseBtn2'].forEach((sel) => {
  $(sel).addEventListener('click', surprise);
});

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

let stickyRaf = 0;
el.drawerScroll.addEventListener('scroll', () => {
  if (stickyRaf) return;
  stickyRaf = requestAnimationFrame(() => {
    stickyRaf = 0;
    syncDetailSticky();
  });
}, { passive: true });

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

/* ---------- 语言切换 ---------- */
function applyStaticI18n() {
  document.documentElement.lang = lang === 'en' ? 'en' : lang === 'ja' ? 'ja' : 'zh-CN';
  document.title = t('docTitle');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('docDesc'));
  $$('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-html]').forEach((node) => { node.innerHTML = t(node.dataset.i18nHtml); });
  $$('[data-i18n-attr]').forEach((node) => {
    node.dataset.i18nAttr.split(';').forEach((pair) => {
      const idx = pair.indexOf(':');
      if (idx < 0) return;
      const attr = pair.slice(0, idx).trim();
      const key = pair.slice(idx + 1).trim();
      if (attr && key) node.setAttribute(attr, t(key));
    });
  });
}

function applyLangButton() {
  const btn = $('#langBtn');
  if (!btn) return;
  const label = btn.querySelector('.lang-label');
  if (label) label.textContent = t('langLabel');
  btn.title = t('langTitle');
  btn.setAttribute('aria-label', t('langTitle'));
}

function applyLanguage() {
  applyStaticI18n();
  applyLangButton();
  syncPlaceholder();
  const curTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(curTheme, false);
  updateDirBtn();
  renderDataMeta();
  if (state.all.length) {
    buildFilters();
    syncChips();
    if (state.detailId && state.detailP) {
      stopCry();
      el.drawerScroll.innerHTML = detailHtml(state.detailP);
      requestAnimationFrame(() => {
        $$('.bar i', el.drawerScroll).forEach((bar) => { bar.style.width = bar.dataset.w + '%'; });
        syncDetailSticky();
      });
    }
    setHero(state.heroId);
    applyFilters({ keepScroll: true });
  } else {
    el.resultText.textContent = t('loadingResult');
  }
}

function initLang() {
  applyLangButton();
  const btn = $('#langBtn');
  btn?.addEventListener('click', () => {
    const order = ['zh', 'en', 'ja'];
    lang = order[(order.indexOf(lang) + 1) % order.length];
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyLanguage();
  });
}

/* ---------- 移动端顶栏抽屉 ---------- */
function initNav() {
  const nav = $('#topnav');
  const toggle = $('#navToggle');
  if (!nav || !toggle) return;

  const isOpen = () => nav.classList.contains('open');
  const setOpen = (open, focusFirst) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open && focusFirst) {
      const first = nav.querySelector('.ghost-btn');
      if (first) first.focus({ preventScroll: true });
    }
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = !isOpen();
    setOpen(next, next && e.detail === 0);
  });

  // 语言、主题是面板内的开关，保持展开方便连续操作；随机会离开当前视图、收藏会重排列表，点完即收起
  nav.addEventListener('click', (e) => {
    const btn = e.target.closest('.ghost-btn');
    if (btn && btn.id !== 'langBtn' && btn.id !== 'themeBtn') setOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!isOpen()) return;
    if (nav.contains(e.target) || toggle.contains(e.target)) return;
    setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    setOpen(false);
    toggle.focus({ preventScroll: true });
  });

  const mq = window.matchMedia('(max-width: 720px)');
  const onBreakpoint = () => { if (!mq.matches) setOpen(false); };
  if (mq.addEventListener) mq.addEventListener('change', onBreakpoint);
  else if (mq.addListener) mq.addListener(onBreakpoint);
}

initTheme();
applyStaticI18n();
initLang();
initNav();
boot();
