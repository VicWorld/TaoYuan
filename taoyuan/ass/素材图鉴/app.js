/* ==========================================================
   像素素材图鉴 · app.js（标准农场素材合集 全中文版）
   ========================================================== */
(() => {
'use strict';

const D = window.ASSET_DATA;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('pxv.sfp.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pxv.sfp.' + k, JSON.stringify(v)); } catch (e) {} },
};

/* ----------------------------------------------------------
   像素图标（12×12 点阵）
   ---------------------------------------------------------- */
const ICONS = {
  search: ['....####....', '...#....#...', '..#......#..', '..#......#..', '..#......#..', '..#......#..', '...#....#...', '....#####...', '........##..', '.........##.', '..........##', '...........#'],
  all: ['............', '.####..####.', '.####..####.', '.####..####.', '.####..####.', '............', '............', '.####..####.', '.####..####.', '.####..####.', '.####..####.', '............'],
  char: ['....####....', '...######...', '...#.##.#...', '...######...', '....####....', '..########..', '.##########.', '.#.######.#.', '.#.######.#.', '...##..##...', '...##..##...', '..###..###..'],
  enemy: ['...######...', '..########..', '.##########.', '.##..##..##.', '.##..##..##.', '.##########.', '..###..###..', '...######...', '...#.##.#...', '...######...', '............', '............'],
  animal: ['..##....##..', '.####..####.', '.####..####.', '..##....##..', '##........##', '##..####..##', '...######...', '..########..', '..########..', '..###..###..', '............', '............'],
  vehicle: ['......##....', '......##....', '..######....', '..#....#....', '.##########.', '############', '############', '.###....###.', '#..#...#...#', '#..#...#...#', '.##.....###.', '............'],
  build: ['.....##.....', '....####....', '...######...', '..########..', '.##########.', '############', '.#........#.', '.#.##..##.#.', '.#.##..##.#.', '.#....##...#', '.#....##...#', '.##########.'],
  indoor: ['............', '..########..', '..#......#..', '..#......#..', '..#......#..', '..########..', '.##########.', '.##########.', '.#........#.', '.#........#.', '.#........#.', '............'],
  decor: ['.....##.....', '....####....', '...######...', '....####....', '.....##.....', '.....##.....', '.....##.....', '.....##.....', '.....##.....', '....####....', '...######...', '............'],
  plant: ['....####....', '..########..', '.##########.', '############', '############', '.##########.', '..########..', '....####....', '.....##.....', '.....##.....', '....####....', '...######...'],
  crop: ['........##..', '.......###..', '..##..###...', '.####.##....', '..########..', '....###.....', '.....##.....', '.....##.....', '............', '############', '#.#.#.#.#.#.', '############'],
  tile: ['############', '#....#.....#', '#....#.....#', '#....#.....#', '############', '#..#....#..#', '#..#....#..#', '#..#....#..#', '############', '#....#.....#', '#....#.....#', '############'],
  icon: ['....####....', '...######...', '..##.#####..', '.##.#######.', '############', '.##########.', '..########..', '...######...', '....####....', '.....##.....', '............', '............'],
  fx: ['.....#......', '.....#......', '....###.....', '#..#####..#.', '.#########..', '..#######...', '.#########..', '#..#####..#.', '....###.....', '.....#......', '.....#......', '............'],
  ui: ['############', '#..........#', '#.###......#', '#..........#', '############', '#..........#', '#..######..#', '#..#....#..#', '#..######..#', '#..........#', '#..........#', '############'],
  folder: ['............', '####........', '#..#........', '#...######..', '#..........#', '#..........#', '#..........#', '#..........#', '#..........#', '############', '............', '............'],
  box: ['............', '..########..', '.#........#.', '############', '#....##....#', '#....##....#', '#..........#', '#..........#', '#..........#', '############', '............', '............'],
  film: ['............', '############', '#.#......#.#', '####....####', '#.#......#.#', '####....####', '#.#......#.#', '####....####', '#.#......#.#', '############', '............', '............'],
  play: ['............', '..##........', '..####......', '..######....', '..########..', '..#########.', '..#########.', '..########..', '..######....', '..####......', '..##........', '............'],
  pause: ['............', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '..###..###..', '............'],
  stepl: ['............', '.##......##.', '.##....####.', '.##..######.', '.##.#######.', '.##########.', '.##########.', '.##.#######.', '.##..######.', '.##....####.', '.##......##.', '............'],
  stepr: ['............', '.##......##.', '.####....##.', '.######..##.', '.#######.##.', '.##########.', '.##########.', '.#######.##.', '.######..##.', '.####....##.', '.##......##.', '............'],
  plus: ['............', '.....##.....', '.....##.....', '.....##.....', '.....##.....', '.##########.', '.##########.', '.....##.....', '.....##.....', '.....##.....', '.....##.....', '............'],
  minus: ['............', '............', '............', '............', '............', '.##########.', '.##########.', '............', '............', '............', '............', '............'],
  close: ['............', '.##......##.', '.###....###.', '..###..###..', '...######...', '....####....', '....####....', '...######...', '..###..###..', '.###....###.', '.##......##.', '............'],
  left: ['............', '......##....', '.....##.....', '....##......', '...##.......', '..##........', '..##........', '...##.......', '....##......', '.....##.....', '......##....', '............'],
  right: ['............', '....##......', '.....##.....', '......##....', '.......##...', '........##..', '........##..', '.......##...', '......##....', '.....##.....', '....##......', '............'],
  star: ['.....##.....', '.....##.....', '....####....', '############', '.##########.', '..########..', '...######...', '...######...', '..###..###..', '..##....##..', '.##......##.', '............'],
  grid: ['############', '#...#...#..#', '#...#...#..#', '#...#...#..#', '############', '#...#...#..#', '#...#...#..#', '#...#...#..#', '############', '#...#...#..#', '#...#...#..#', '############'],
  fit: ['####....####', '#..........#', '#..........#', '#...####...#', '....#..#....', '....#..#....', '....#..#....', '....#..#....', '#...####...#', '#..........#', '#..........#', '####....####'],
  copy: ['............', '...#######..', '...#.....#..', '.#######.#..', '.#.....#.#..', '.#.....#.#..', '.#.....#.#..', '.#.....###..', '.#.....#....', '.#######....', '............', '............'],
  open: ['............', '......######', '.........###', '........##.#', '.......##..#', '..####.#....', '..#...#.....', '..#.........', '..#......#..', '..#......#..', '..########..', '............'],
  download: ['.....##.....', '.....##.....', '.....##.....', '.....##.....', '..########..', '...######...', '....####....', '.....##.....', '............', '.#........#.', '.##########.', '............'],
  checker: ['######......', '######......', '######......', '######......', '######......', '######......', '......######', '......######', '......######', '......######', '......######', '......######'],
  heart: ['............', '.###...###..', '#####.#####.', '###########.', '###########.', '.#########..', '..#######...', '...#####....', '....###.....', '.....#......', '............', '............'],
  tri: ['....', '#...', '##..', '###.', '##..', '#...', '....'],
};
const iconCache = {};
function iconSvg(name) {
  if (iconCache[name]) return iconCache[name];
  const rows = ICONS[name]; if (!rows) return '';
  const W = rows[0].length, H = rows.length;
  let r = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < W) {
      if (row[x] === '#') { let s = x; while (x < W && row[x] === '#') x++; r += `<rect x="${s}" y="${y}" width="${x - s}" height="1"/>`; }
      else x++;
    }
  });
  return (iconCache[name] = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">${r}</svg>`);
}
function icon(name, cls = '') { return `<i class="ico ${cls}">${iconSvg(name)}</i>`; }
function hydrateIcons(root = document) { $$('[data-icon]', root).forEach(e => { e.innerHTML = iconSvg(e.dataset.icon); e.classList.add('ico'); }); }

/* ----------------------------------------------------------
   数据预处理
   ---------------------------------------------------------- */
const PACK_COLORS = ['#ffcc4d', '#5fe3c0', '#ff7a9c', '#7aa8ff', '#c98bff', '#ff9a52', '#8ee05a', '#4fd2ff', '#ff6b6b', '#e6d36a', '#9fb0c8', '#ffa8e0'];
const packs = D.packs, folders = D.folders, items = D.items, cats = D.cats;
const CAT_ICON = { char: 'char', enemy: 'enemy', animal: 'animal', vehicle: 'vehicle', build: 'build', indoor: 'indoor', decor: 'decor', plant: 'plant', crop: 'crop', tile: 'tile', icon: 'icon', fx: 'fx', ui: 'ui' };

function urlOf(path) { return '../' + path.split('/').map(s => encodeURIComponent(s).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29')).join('/'); }

folders.forEach((f, i) => { f.id = i; f.kids = []; f.count = 0; f.anim = 0; f.depth = 0; });
folders.forEach(f => { if (f.u >= 0) { folders[f.u].kids.push(f.id); } });
const packOfFolder = new Map(packs.map((p, i) => [p.f, i]));
folders.forEach(f => {
  let d = 0, k = f.id, chain = [];
  while (k >= 0) { chain.unshift(folders[k].z); if (folders[k].u < 0) break; k = folders[k].u; d++; }
  f.depth = d; f.pack = packOfFolder.get(k); f.zpath = chain;
});
{
  let n = 0;
  const walk = id => { const f = folders[id]; f.pre = n++; f.kids.forEach(walk); f.post = n - 1; };
  packs.forEach(p => walk(p.f));
}
items.forEach((it, i) => {
  it.id = i;
  const f = folders[it.f];
  it.path = f.p + '/' + it.n;
  it.url = urlOf(it.path);
  it.pack = f.pack;
  const extraSearch = [
    it.desc || '',
    cats[it.c] ? cats[it.c].z : '',
    it.rn ? it.rn.join(' ') : '',
    it.list ? it.list.join(' ') : '',
  ].join(' ');
  it.key = (it.z + ' ' + f.zpath.join(' ') + ' ' + extraSearch + ' ' + it.path.replace(/[_\-]/g, ' ')).toLowerCase();
  let k = it.f;
  while (k >= 0) { folders[k].count++; if (it.a || it.gif) folders[k].anim++; k = folders[k].u; }
});
const catCount = cats.map(() => 0);
items.forEach(it => catCount[it.c]++);
const totalAnim = items.filter(it => it.a || it.gif).length;

/* ----------------------------------------------------------
   帧信息
   ---------------------------------------------------------- */
const overrides = new Map();
function animInfo(it) {
  if (overrides.has(it.id)) return overrides.get(it.id);
  if (!it.a) return null;
  if (it._info) return it._info;
  const [fw, fh, rows, v] = it.a;
  const rowFrames = rows.map(r => typeof r === 'number' ? Array.from({ length: r }, (_, i) => i) : r);
  return (it._info = { fw, fh, cols: Math.floor(it.w / fw), R: rowFrames.length, rowFrames, v: !!v });
}
function defaultRow(info) { const r = info.rowFrames.findIndex(f => f.length >= 2); return r < 0 ? 0 : r; }
function framesOf(info, mode, row) {
  if (mode === 'all' || info.v) {
    const out = [];
    info.rowFrames.forEach((cols, r) => cols.forEach(c => out.push([c, r])));
    return out;
  }
  return (info.rowFrames[row] || []).map(c => [c, row]);
}
function thumbFrames(it) {
  const info = animInfo(it); if (!info) return null;
  const f = framesOf(info, info.v ? 'all' : 'row', defaultRow(info));
  return f.length ? f : [[0, 0]];
}

/* ----------------------------------------------------------
   图片缓存
   ---------------------------------------------------------- */
const imgCache = new Map();
function loadImg(url) {
  let rec = imgCache.get(url);
  if (rec) return rec.p;
  const img = new Image();
  rec = { img, ok: false };
  rec.p = new Promise((res, rej) => {
    img.onload = () => { rec.ok = true; res(img); };
    img.onerror = rej;
  });
  img.decoding = 'async';
  img.src = url;
  imgCache.set(url, rec);
  if (imgCache.size > 1500) { const k = imgCache.keys().next().value; imgCache.delete(k); }
  return rec.p;
}
function imgReady(url) { const r = imgCache.get(url); return !!(r && r.ok); }

/* ----------------------------------------------------------
   状态
   ---------------------------------------------------------- */
const S = {
  mode: store.get('mode', 'cat'),
  cat: store.get('cat', -1),
  folder: store.get('folder', -1),
  query: '',
  animOnly: store.get('animOnly', false),
  playAll: store.get('playAll', false),
  group: store.get('group', true),
  packFilter: new Set(store.get('packFilter', []).filter(i => i >= 0 && i < packs.length)),
  thumb: store.get('thumb', 156),
  expanded: new Set(store.get('expanded', [])),
  fav: new Set(store.get('fav', [])),
};
if (S.folder >= folders.length) S.folder = -1;
if (S.cat >= cats.length) S.cat = -1;
const saveState = () => {
  store.set('mode', S.mode); store.set('cat', S.cat); store.set('folder', S.folder);
  store.set('animOnly', S.animOnly); store.set('playAll', S.playAll); store.set('group', S.group);
  store.set('packFilter', [...S.packFilter]); store.set('thumb', S.thumb); store.set('expanded', [...S.expanded]);
};
const saveFav = () => store.set('fav', [...S.fav]);
const isFav = it => S.fav.has(it.path);

/* ----------------------------------------------------------
   DOM
   ---------------------------------------------------------- */
const el = {
  nav: $('#nav'), search: $('#search'), searchWrap: $('.search'), crumbs: $('#crumbs'), count: $('#topCount'),
  gridWrap: $('#gridWrap'), grid: $('#grid'), sizer: $('#gridSizer'), empty: $('#empty'), emptySub: $('#emptySub'),
  zoomRange: $('#zoomRange'), zoomVal: $('#zoomVal'), zoomHud: $('#zoomHud'),
  animOnly: $('#animOnly'), playAll: $('#playAll'), group: $('#groupToggle'),
  packWrap: $('#packFilterWrap'), packMenu: $('#packMenu'), packLabel: $('#packFilterLabel'),
  toast: $('#toast'), tip: $('#tooltip'),
};
hydrateIcons();
$('#brandSub').textContent = `${packs.length} 个素材包 · ${items.length.toLocaleString()} 张图 · ${totalAnim.toLocaleString()} 个动画`;

/* ----------------------------------------------------------
   侧边栏
   ---------------------------------------------------------- */
function renderNav() {
  $$('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.mode === S.mode));
  const nav = el.nav; nav.innerHTML = '';
  if (S.mode === 'cat') {
    nav.appendChild(h('div', 'nav-sec', '分类'));
    const mk = (idx, label, ic, count) => {
      const b = h('button', 'nav-item' + (S.cat === idx ? ' on' : ''), `${icon(ic)}<span class="label">${label}</span><span class="count">${count.toLocaleString()}</span>`);
      b.onclick = () => { S.cat = idx; S.query && clearSearch(false); afterNav(); };
      nav.appendChild(b);
    };
    mk(-1, '全部素材', 'all', items.length);
    cats.forEach((c, i) => mk(i, c.z, CAT_ICON[c.id] || 'box', catCount[i]));
    nav.appendChild(h('div', 'nav-sec', '素材包'));
    packs.forEach((p, i) => {
      const b = h('button', 'nav-item', `<i class="dot" style="background:${PACK_COLORS[i % 12]}"></i><span class="label">${esc(p.z)}</span><span class="count">${p.n.toLocaleString()}</span>`);
      b.title = p.z;
      b.onclick = () => { S.mode = 'pack'; S.folder = p.f; S.expanded.add(p.f); afterNav(); };
      nav.appendChild(b);
    });
  } else if (S.mode === 'pack') {
    nav.appendChild(h('div', 'nav-sec', '素材包 · 文件夹'));
    const all = h('button', 'nav-item' + (S.folder === -1 ? ' on' : ''), `${icon('all')}<span class="label">全部素材包</span><span class="count">${items.length.toLocaleString()}</span>`);
    all.onclick = () => { S.folder = -1; afterNav(); };
    nav.appendChild(all);
    const tree = h('div', 'tree');
    const addRow = (id) => {
      const f = folders[id];
      const isPack = f.u < 0;
      const open = S.expanded.has(id);
      const hasKids = f.kids.length > 0;
      const row = h('button', 'tree-row' + (isPack ? ' pack' : '') + (S.folder === id ? ' on' : ''));
      row.style.paddingLeft = (6 + f.depth * 14) + 'px';
      row.dataset.id = id;
      row.innerHTML = `<span class="tw${open ? ' open' : ''}${hasKids ? '' : ' leaf'}">${iconSvgTri()}</span>` +
        (isPack ? `<i class="dot" style="background:${PACK_COLORS[f.pack % 12]}"></i>` : '') +
        `<span class="label">${esc(f.z)}</span><span class="count">${f.count.toLocaleString()}</span>`;
      row.title = f.z;
      row.onclick = (e) => {
        const onTw = e.target.closest('.tw');
        if (onTw && hasKids) { toggleExpand(id); return; }
        if (S.folder === id && hasKids && !onTw) { toggleExpand(id); }
        else { S.folder = id; if (hasKids) S.expanded.add(id); }
        afterNav();
      };
      tree.appendChild(row);
      if (open) f.kids.forEach(addRow);
    };
    packs.forEach(p => addRow(p.f));
    nav.appendChild(tree);
    requestAnimationFrame(() => { const on = $('.tree-row.on', nav); if (on) on.scrollIntoView({ block: 'nearest' }); });
  } else {
    nav.appendChild(h('div', 'nav-sec', '我的收藏'));
    const b = h('button', 'nav-item on', `${icon('star')}<span class="label">全部收藏</span><span class="count">${S.fav.size}</span>`);
    nav.appendChild(b);
    const p = h('div', 'nav-sec', '');
    p.style.letterSpacing = '0'; p.style.lineHeight = '20px';
    p.innerHTML = '在查看器中按 <kbd>S</kbd> 或点击 ★<br>即可收藏素材，收藏保存在本机浏览器中。';
    nav.appendChild(p);
  }
}
function iconSvgTri() { return '<svg viewBox="0 0 4 7" width="6" height="10" shape-rendering="crispEdges" fill="currentColor"><rect x="0" y="0" width="1" height="7"/><rect x="1" y="1" width="1" height="5"/><rect x="2" y="2" width="1" height="3"/><rect x="3" y="3" width="1" height="1"/></svg>'; }
function toggleExpand(id) { if (S.expanded.has(id)) S.expanded.delete(id); else S.expanded.add(id); saveState(); renderNav(); }
function afterNav(keepScroll) { saveState(); renderNav(); refresh(keepScroll); }
$$('#modeSeg button').forEach(b => b.onclick = () => { S.mode = b.dataset.mode; afterNav(); });

/* ----------------------------------------------------------
   过滤 & 分组
   ---------------------------------------------------------- */
function isUnder(it, fid) { const f = folders[fid], g = folders[it.f]; return g.pre >= f.pre && g.pre <= f.post; }
function computeList() {
  let list;
  const q = S.query.trim().toLowerCase();
  if (S.mode === 'pack' && S.folder >= 0) list = items.filter(it => isUnder(it, S.folder));
  else if (S.mode === 'fav') list = items.filter(isFav);
  else if (S.mode === 'cat' && S.cat >= 0) list = items.filter(it => it.c === S.cat);
  else list = items.slice();
  if (S.mode !== 'pack' && S.packFilter.size) list = list.filter(it => S.packFilter.has(it.pack));
  if (S.animOnly) list = list.filter(it => it.a || it.gif || overrides.has(it.id));
  if (q) {
    const toks = q.split(/\s+/).filter(Boolean);
    list = list.filter(it => toks.every(t => it.key.includes(t)));
  }
  return list;
}
function sectionTitle(fid) {
  const f = folders[fid];
  let chain = f.zpath;
  if (S.mode === 'pack' && S.folder >= 0) {
    const root = folders[S.folder];
    chain = chain.slice(root.depth + 1);
    if (!chain.length) chain = [root.z];
  }
  return chain;
}
function buildSections(list) {
  const secs = [];
  if (!S.group) { if (list.length) secs.push({ fid: -1, items: list }); return secs; }
  let cur = null;
  for (const it of list) {
    if (!cur || cur.fid !== it.f) { cur = { fid: it.f, items: [] }; secs.push(cur); }
    cur.items.push(it);
  }
  return secs;
}

/* ----------------------------------------------------------
   顶栏
   ---------------------------------------------------------- */
function renderCrumbs(n) {
  const c = el.crumbs; c.innerHTML = '';
  const parts = [];
  if (S.mode === 'cat') {
    parts.push({ t: '分类', fn: () => { S.cat = -1; afterNav(); } });
    parts.push({ t: S.cat >= 0 ? cats[S.cat].z : '全部素材' });
  } else if (S.mode === 'pack') {
    parts.push({ t: '素材包', fn: () => { S.folder = -1; afterNav(); } });
    if (S.folder >= 0) {
      const chain = []; let k = S.folder;
      while (k >= 0) { chain.unshift(k); k = folders[k].u; }
      chain.forEach(id => parts.push({ t: folders[id].z, fn: () => { S.folder = id; S.expanded.add(id); afterNav(); } }));
    } else parts.push({ t: '全部素材包' });
  } else {
    parts.push({ t: '我的收藏' });
  }
  if (S.query.trim()) parts.push({ t: `搜索“${S.query.trim()}”` });
  parts.forEach((p, i) => {
    if (i) c.appendChild(h('span', 'sep', '›'));
    const s = h('span', 'c' + (i === parts.length - 1 ? ' last' : ''), esc(p.t));
    if (p.fn && i !== parts.length - 1) s.onclick = p.fn;
    c.appendChild(s);
  });
  const animN = G.flat.filter(it => it.a || it.gif).length;
  el.count.textContent = `${n.toLocaleString()} 项` + (animN ? ` · ${animN.toLocaleString()} 个动画` : '');
}
function renderTools() {
  el.animOnly.classList.toggle('on', S.animOnly);
  el.playAll.classList.toggle('on', S.playAll);
  el.group.classList.toggle('on', S.group);
  el.packWrap.classList.toggle('hidden', S.mode === 'pack');
  el.packLabel.textContent = S.packFilter.size === 0 ? '全部素材包' : S.packFilter.size === 1 ? packs[[...S.packFilter][0]].z : `已选 ${S.packFilter.size} 个素材包`;
  $('#packFilterBtn').classList.toggle('on', S.packFilter.size > 0);
}
function renderPackMenu() {
  const m = el.packMenu; m.innerHTML = '';
  const all = h('button', 'menu-item' + (S.packFilter.size === 0 ? ' on' : ''), `<i class="check"></i>全部素材包<span class="count">${items.length.toLocaleString()}</span>`);
  all.onclick = () => { S.packFilter.clear(); saveState(); renderPackMenu(); refresh(); };
  m.appendChild(all); m.appendChild(h('div', 'menu-sep'));
  packs.forEach((p, i) => {
    const b = h('button', 'menu-item' + (S.packFilter.has(i) ? ' on' : ''), `<i class="check"></i><i class="dot" style="background:${PACK_COLORS[i % 12]}"></i>${esc(p.z)}<span class="count">${p.n.toLocaleString()}</span>`);
    b.onclick = () => { if (S.packFilter.has(i)) S.packFilter.delete(i); else S.packFilter.add(i); saveState(); renderPackMenu(); refresh(); };
    m.appendChild(b);
  });
}
$('#packFilterBtn').onclick = (e) => { e.stopPropagation(); renderPackMenu(); el.packWrap.classList.toggle('open'); };
document.addEventListener('click', (e) => { if (!el.packWrap.contains(e.target)) el.packWrap.classList.remove('open'); });
el.animOnly.onclick = () => { S.animOnly = !S.animOnly; saveState(); refresh(); };
el.playAll.onclick = () => { S.playAll = !S.playAll; saveState(); renderTools(); if (!S.playAll) resetAnims(); toast(S.playAll ? '网格动画：全部播放' : '网格动画：悬停播放'); };
el.group.onclick = () => { S.group = !S.group; saveState(); refresh(true); };

/* ----------------------------------------------------------
   虚拟网格
   ---------------------------------------------------------- */
const G = { flat: [], sections: [], rows: [], total: 0, cols: 1, cardW: 0, cardH: 0, gap: 12, pad: 24, ver: 0, rowEls: new Map(), anims: new Map(), compact: false };
const HEAD_H = 44, TOP_PAD = 14, META_H = 40;

function refresh(keepScroll) {
  const list = computeList();
  G.flat = list;
  G.sections = buildSections(list);
  renderTools();
  renderCrumbs(list.length);
  el.empty.classList.toggle('hidden', list.length > 0);
  if (!list.length) {
    el.emptySub.textContent = S.mode === 'fav' ? '还没有收藏任何素材，打开素材后按 S 收藏' : (S.query ? '没有匹配的结果，换个关键词试试吧' : '换个分类或关闭“仅动画”试试');
  }
  layout();
  if (!keepScroll) el.gridWrap.scrollTop = 0;
  render(true);
}

function layout() {
  const W = el.gridWrap.clientWidth;
  const cell = S.thumb;
  G.compact = cell < 100;
  G.gap = cell < 100 ? 8 : 12;
  G.pad = 24;
  const inner = W - G.pad * 2;
  G.cols = Math.max(1, Math.floor((inner + G.gap) / (cell + G.gap)));
  G.cardW = Math.floor((inner - G.gap * (G.cols - 1)) / G.cols);
  G.cardH = G.compact ? G.cardW : G.cardW + META_H - 8;
  const rows = [];
  let y = TOP_PAD;
  G.sections.forEach((sec, si) => {
    if (sec.fid >= 0) { rows.push({ t: 'h', y, h: HEAD_H, sec, si }); y += HEAD_H; }
    for (let i = 0; i < sec.items.length; i += G.cols) {
      rows.push({ t: 'r', y, h: G.cardH, items: sec.items.slice(i, i + G.cols), si });
      y += G.cardH + G.gap;
    }
    y += 10;
  });
  G.rows = rows;
  G.total = y + 40;
  el.sizer.style.height = G.total + 'px';
  G.ver++;
  G.rowEls.forEach(e => e.remove());
  G.rowEls.clear();
  G.anims.clear();
}

function findRow(y) {
  let lo = 0, hi = G.rows.length - 1, ans = G.rows.length;
  while (lo <= hi) { const m = (lo + hi) >> 1; const r = G.rows[m]; if (r.y + r.h >= y) { ans = m; hi = m - 1; } else lo = m + 1; }
  return ans;
}

function render() {
  const st = el.gridWrap.scrollTop, vh = el.gridWrap.clientHeight;
  const lo = st - 300, hi = st + vh + 300;
  const used = new Set();
  for (let i = findRow(lo); i < G.rows.length; i++) {
    const r = G.rows[i];
    if (r.y > hi) break;
    used.add(i);
    if (!G.rowEls.has(i)) {
      const e = r.t === 'h' ? makeHead(r) : makeRow(r, i);
      el.grid.appendChild(e);
      G.rowEls.set(i, e);
    }
  }
  G.rowEls.forEach((e, i) => {
    if (!used.has(i)) { e.remove(); G.rowEls.delete(i); (e._anims || []).forEach(a => G.anims.delete(a.key)); }
  });
}

function makeHead(r) {
  const e = h('div', 'g-head');
  e.style.top = r.y + 'px'; e.style.height = r.h + 'px';
  const sec = r.sec, f = folders[sec.fid];
  const chain = sectionTitle(sec.fid);
  const color = PACK_COLORS[f.pack % 12];
  const t = chain.map((c, i) => i === chain.length - 1 ? `<b>${esc(c)}</b>` : esc(c)).join('<span class="s">/</span>');
  e.innerHTML = `<i class="bar" style="background:${color}"></i><span class="t">${t}</span><span class="line"></span><span class="n">${sec.items.length} 项</span>`;
  e.querySelector('.t').style.cursor = 'pointer';
  e.querySelector('.t').onclick = () => { S.mode = 'pack'; S.folder = sec.fid; let k = sec.fid; while (k >= 0) { S.expanded.add(k); k = folders[k].u; } S.query && clearSearch(false); afterNav(); };
  return e;
}

function fitScale(w, hh, bw, bh) {
  const fit = Math.min(bw / w, bh / hh);
  if (fit >= 1) return Math.max(1, Math.floor(fit));
  return fit;
}

function makeRow(r) {
  const e = h('div', 'g-row');
  e.style.top = r.y + 'px'; e.style.height = r.h + 'px';
  e._anims = [];
  r.items.forEach((it, ci) => {
    const x = G.pad + ci * (G.cardW + G.gap);
    e.appendChild(makeCard(it, x, e));
  });
  return e;
}

function makeCard(it, x, rowEl) {
  const c = h('div', 'card' + (G.compact ? ' compact' : ''));
  c.style.left = x + 'px'; c.style.width = G.cardW + 'px'; c.style.height = G.cardH + 'px';
  c.dataset.id = it.id;
  const th = h('div', 'thumb');
  const tw = G.cardW - 8, thh = G.cardH - (G.compact ? 8 : META_H) - 4;
  const bw = tw - (G.compact ? 8 : 16), bh = thh - (G.compact ? 8 : 16);
  const info = animInfo(it);
  let nFrames = 0;
  if (info) {
    const frames = thumbFrames(it);
    nFrames = frames.length;
    const k = fitScale(info.fw, info.fh, bw, bh);
    const s = h('div', 'spr');
    s.style.width = Math.round(info.fw * k) + 'px';
    s.style.height = Math.round(info.fh * k) + 'px';
    s.style.backgroundImage = `url("${it.url}")`;
    s.style.backgroundSize = `${it.w * k}px ${it.h * k}px`;
    const [c0, r0] = frames[0];
    s.style.backgroundPosition = `${-c0 * info.fw * k}px ${-r0 * info.fh * k}px`;
    th.appendChild(s);
    if (imgReady(it.url)) s.classList.add('ok'); else loadImg(it.url).then(() => s.classList.add('ok')).catch(() => {});
    if (frames.length > 1) {
      const a = { key: it.id, el: s, frames, k, fw: info.fw, fh: info.fh, i: 0, card: c };
      rowEl._anims.push(a);
      G.anims.set(it.id, a);
    }
  } else {
    const k = fitScale(it.w, it.h, bw, bh);
    const img = new Image();
    img.decoding = 'async';
    img.draggable = false;
    img.width = Math.max(1, Math.round(it.w * k));
    img.height = Math.max(1, Math.round(it.h * k));
    if (k < 0.5) img.className = 'smooth';
    img.onload = () => img.classList.add('ok');
    img.src = it.url;
    if (img.complete) img.classList.add('ok');
    th.appendChild(img);
  }
  c.appendChild(th);
  if (info && nFrames > 1) c.appendChild(h('span', 'badge', `${icon('film')}<span>${nFrames}帧</span>`));
  else if (it.gif) c.appendChild(h('span', 'badge gif', `${icon('film')}<span>动图·${it.gif}帧</span>`));
  if (isFav(it)) c.appendChild(h('i', 'fav-dot ico', iconSvg('star')));
  if (!G.compact) {
    const meta = h('div', 'meta');
    const sub = info
      ? `<span>${it.w}×${it.h}</span><span class="a">帧 ${info.fw}×${info.fh}</span>`
      : it.gif
        ? `<span>${it.w}×${it.h}</span><span class="g">GIF 演示</span>`
        : `<span>${it.w}×${it.h}</span>`;
    meta.innerHTML = `<span class="name" title="${esc(it.z)}">${esc(it.z)}</span><span class="sub">${sub}${it.s ? '<span class="src">源文件</span>' : ''}</span>`;
    c.appendChild(meta);
  }
  return c;
}

/* 网格事件 */
let hoverAnim = null;
el.grid.addEventListener('mouseover', (e) => {
  const c = e.target.closest('.card'); if (!c) return;
  const id = +c.dataset.id;
  const a = G.anims.get(id);
  if (hoverAnim && hoverAnim !== a && !S.playAll) resetAnim(hoverAnim);
  hoverAnim = a || null;
  if (G.compact) showTip(c, items[id]);
});
el.grid.addEventListener('mouseout', (e) => {
  const c = e.target.closest('.card'); if (!c) return;
  if (e.relatedTarget && c.contains(e.relatedTarget)) return;
  if (hoverAnim && hoverAnim.card === c) { if (!S.playAll) resetAnim(hoverAnim); hoverAnim = null; }
  hideTip();
});
el.grid.addEventListener('click', (e) => {
  const c = e.target.closest('.card'); if (!c) return;
  openViewer(+c.dataset.id);
});
let scrollRaf = 0;
el.gridWrap.addEventListener('scroll', () => {
  if (scrollRaf) return;
  scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; render(); });
}, { passive: true });
let resizeT = 0;
new ResizeObserver(() => {
  clearTimeout(resizeT);
  resizeT = setTimeout(() => relayoutKeep(null), 60);
}).observe(el.gridWrap);

function resetAnim(a) {
  a.i = 0;
  const [c, r] = a.frames[0];
  a.el.style.backgroundPosition = `${-c * a.fw * a.k}px ${-r * a.fh * a.k}px`;
}
function resetAnims() { G.anims.forEach(a => { if (a !== hoverAnim) resetAnim(a); }); }
function stepAnim(a) {
  a.i = (a.i + 1) % a.frames.length;
  const [c, r] = a.frames[a.i];
  a.el.style.backgroundPosition = `${-c * a.fw * a.k}px ${-r * a.fh * a.k}px`;
}

/* ----------------------------------------------------------
   缩放（Ctrl + 滚轮）
   ---------------------------------------------------------- */
const ZMIN = 56, ZMAX = 360;
el.zoomRange.min = ZMIN; el.zoomRange.max = ZMAX;
function updateZoomUI() {
  el.zoomRange.value = S.thumb;
  const pct = Math.round(S.thumb / 148 * 100);
  el.zoomVal.textContent = pct + '%';
  return pct;
}
let hudT = 0;
function showHud(text) {
  el.zoomHud.textContent = text;
  el.zoomHud.classList.add('show');
  clearTimeout(hudT); hudT = setTimeout(() => el.zoomHud.classList.remove('show'), 700);
}
function relayoutKeep(anchorY) {
  const st = el.gridWrap.scrollTop;
  const ay = anchorY == null ? 0 : anchorY;
  const ri = findRow(st + ay);
  let anchorItem = null, anchorHead = null, frac = 0;
  const r = G.rows[ri];
  if (st <= 0 && !ay) { layout(); el.gridWrap.scrollTop = 0; render(); return; }
  if (r) {
    if (r.t === 'r') anchorItem = r.items[0]; else anchorHead = r.sec;
    frac = (st + ay - r.y) / (r.h || 1);
  }
  layout();
  if (anchorHead) {
    const nr = G.rows.findIndex(x => x.t === 'h' && x.sec === anchorHead);
    if (nr >= 0) { const row = G.rows[nr]; el.gridWrap.scrollTop = row.y + clamp(frac, 0, 1) * row.h - ay; }
  } else if (anchorItem) {
    const nr = G.rows.findIndex(x => x.t === 'r' && x.items.includes(anchorItem));
    if (nr >= 0) {
      const row = G.rows[nr];
      el.gridWrap.scrollTop = row.y + clamp(frac, 0, 1) * row.h - ay;
    }
  }
  render();
}
let zoomRaf = 0, zoomAnchor = 0;
function setThumb(v, anchorY, hud = true) {
  v = Math.round(clamp(v, ZMIN, ZMAX));
  if (v === S.thumb) return;
  S.thumb = v;
  zoomAnchor = anchorY;
  const pct = updateZoomUI();
  if (hud) showHud(pct + '%');
  if (!zoomRaf) zoomRaf = requestAnimationFrame(() => { zoomRaf = 0; relayoutKeep(zoomAnchor); saveState(); });
}
el.zoomRange.addEventListener('input', () => setThumb(+el.zoomRange.value, el.gridWrap.clientHeight / 2, false));
$('#zoomIn').onclick = () => setThumb(S.thumb * 1.2, el.gridWrap.clientHeight / 2);
$('#zoomOut').onclick = () => setThumb(S.thumb / 1.2, el.gridWrap.clientHeight / 2);

window.addEventListener('wheel', (e) => {
  if (!(e.ctrlKey || e.metaKey)) return;
  e.preventDefault();
  if (V.open) {
    if (e.target.closest('#vStage')) viewerWheelZoom(e);
    return;
  }
  const rect = el.gridWrap.getBoundingClientRect();
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  const factor = Math.exp(-dy * 0.0035);
  setThumb(S.thumb * factor, clamp(e.clientY - rect.top, 0, rect.height));
}, { passive: false });

/* ----------------------------------------------------------
   搜索
   ---------------------------------------------------------- */
let searchT = 0;
el.search.addEventListener('input', () => {
  el.searchWrap.classList.toggle('has-text', !!el.search.value);
  clearTimeout(searchT);
  searchT = setTimeout(() => { S.query = el.search.value; refresh(); }, 120);
});
el.search.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { clearSearch(); el.search.blur(); }
  if (e.key === 'Enter' && G.flat.length) { el.search.blur(); openViewer(G.flat[0].id); }
});
$('#searchClear').onclick = () => clearSearch();
function clearSearch(doRefresh = true) {
  el.search.value = ''; S.query = ''; el.searchWrap.classList.remove('has-text');
  if (doRefresh) refresh();
}

/* ----------------------------------------------------------
   提示
   ---------------------------------------------------------- */
let toastT = 0;
function toast(msg) {
  el.toast.textContent = msg; el.toast.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.toast.classList.remove('show'), 1400);
}
function showTip(card, it) {
  el.tip.innerHTML = `${esc(it.z)} <span class="en">${it.w}×${it.h}</span>`;
  const r = card.getBoundingClientRect();
  el.tip.classList.add('show');
  const tw = el.tip.offsetWidth;
  el.tip.style.left = clamp(r.left + r.width / 2 - tw / 2, 8, innerWidth - tw - 8) + 'px';
  el.tip.style.top = (r.bottom + 6) + 'px';
}
function hideTip() { el.tip.classList.remove('show'); }
async function copyText(t, msg = '已复制') {
  try { await navigator.clipboard.writeText(t); }
  catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  toast(msg);
}

/* ==========================================================
   查看器
   ========================================================== */
const V = {
  open: false, list: [], idx: 0, it: null, info: null, img: null,
  mode: 'anim', bg: store.get('vbg', 'checker'), grid: store.get('vgrid', true),
  playing: true, fps: store.get('fps', 8), pm: 'row', row: 0, frames: [], fi: 0, acc: 0,
  cur: { s: 1, x: 0, y: 0 }, tgt: { s: 1, x: 0, y: 0 }, dirty: true, snapT: 0,
  hoverCell: null,
};
const ve = {
  root: $('#viewer'), stage: $('#vStage'), canvas: $('#vCanvas'), gif: $('#vGif'), title: $('#vTitle'), tags: $('#vTags'), path: $('#vPath'),
  star: $('#vStar'), play: $('#vPlay'), fps: $('#vFps'), fpsVal: $('#vFpsVal'), frames: $('#vFrames'), rows: $('#vRows'),
  rowsTitle: $('#vRowsTitle'), pmSeg: $('#vPlayModeSeg'), animSec: $('#vAnimSec'), gifSec: $('#vGifSec'), gifMeta: $('#vGifMeta'),
  staticSec: $('#vStaticSec'), frameSec: $('#vFrameSec'), fw: $('#vFw'), fh: $('#vFh'), presets: $('#vPresets'),
  listSec: $('#vListSec'), listMeta: $('#vListMeta'), list: $('#vList'),
  info: $('#vInfo'), meta: $('#vFrameMeta'),
  zoomVal: $('#vZoomVal'), prev: $('#vPrev'), next: $('#vNext'), gridBtn: $('#vGridBtn'), open: $('#vOpen'), dl: $('#vDownload'),
  tip: $('#vTip'),
};
const ctx = ve.canvas.getContext('2d');

function openViewer(id) {
  V.list = G.flat.length ? G.flat : items;
  V.idx = Math.max(0, V.list.findIndex(it => it.id === id));
  V.open = true;
  ve.root.classList.remove('hidden');
  ve.root.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => ve.root.classList.add('show'));
  hideTip();
  loadViewerItem(true);
}
function closeViewer() {
  V.open = false;
  ve.root.classList.remove('show');
  ve.root.setAttribute('aria-hidden', 'true');
  setTimeout(() => { if (!V.open) { ve.root.classList.add('hidden'); ve.gif.classList.add('hidden'); ve.gif.removeAttribute('src'); } }, 220);
  $$('.card.sel').forEach(c => c.classList.remove('sel'));
  if (V.it) { const c = $(`.card[data-id="${V.it.id}"]`); if (c) c.classList.add('sel'); }
}
function navViewer(d) {
  const n = V.idx + d;
  if (n < 0 || n >= V.list.length) return;
  V.idx = n; loadViewerItem(false);
}

function loadViewerItem() {
  const it = V.list[V.idx];
  V.it = it;
  V.info = animInfo(it);
  V.mode = V.info ? 'anim' : 'sheet';
  V.pm = 'row';
  V.row = V.info ? defaultRow(V.info) : 0;
  V.fi = 0; V.acc = 0;
  V.playing = true;
  V.img = null;
  if (it.gif && !V.info) {
    ve.gif.src = it.url;
    ve.gif.style.width = it.w + 'px';
    ve.gif.style.height = it.h + 'px';
    ve.gif.classList.remove('hidden');
  } else {
    ve.gif.classList.add('hidden');
    ve.gif.removeAttribute('src');
  }
  rebuildFrames();
  renderViewerSide();
  ve.prev.disabled = V.idx <= 0;
  ve.next.disabled = V.idx >= V.list.length - 1;
  const url = it.url;
  loadImg(url).then(img => {
    if (V.it !== it) return;
    V.img = img;
    fitView(true);
  }).catch(() => { toast('图片加载失败'); });
  V.dirty = true;
}

function rebuildFrames() {
  V.frames = V.info ? framesOf(V.info, V.pm, V.row) : [];
  if (!V.frames.length && V.info) V.frames = [[0, V.row]];
  V.fi = clamp(V.fi, 0, Math.max(0, V.frames.length - 1));
}

function renderViewerSide() {
  const it = V.it, info = V.info, f = folders[it.f], p = packs[it.pack];
  ve.title.textContent = it.z;
  ve.star.classList.toggle('on', isFav(it));
  const tags = [];
  tags.push(`<span class="tag link" data-cat="${it.c}">${icon(CAT_ICON[cats[it.c].id])}${cats[it.c].z}</span>`);
  tags.push(`<span class="tag link" data-pack="${it.pack}"><i class="dot" style="background:${PACK_COLORS[it.pack % 12]}"></i>${esc(p.z)}</span>`);
  if (info) tags.push(`<span class="tag anim">${icon('film')}序列帧</span>`);
  else if (it.gif) tags.push(`<span class="tag gif">${icon('film')}GIF 动图 · ${it.gif} 帧</span>`);
  if (it.s) tags.push(`<span class="tag src">含 Aseprite 源文件</span>`);
  ve.tags.innerHTML = tags.join('');
  $$('.tag[data-cat]', ve.tags).forEach(t => t.onclick = () => { closeViewer(); S.mode = 'cat'; S.cat = +t.dataset.cat; clearSearch(false); afterNav(); });
  $$('.tag[data-pack]', ve.tags).forEach(t => t.onclick = () => { closeViewer(); S.mode = 'pack'; S.folder = packs[+t.dataset.pack].f; S.expanded.add(S.folder); clearSearch(false); afterNav(); });
  const chain = []; let k = it.f;
  while (k >= 0) { chain.unshift(k); k = folders[k].u; }
  ve.path.innerHTML = chain.map(id => `<span class="p" data-f="${id}">${esc(folders[id].z)}</span>`).join('<span class="s">/</span>');
  $$('.p', ve.path).forEach(s => s.onclick = () => {
    closeViewer(); const id = +s.dataset.f; S.mode = 'pack'; S.folder = id;
    let kk = id; while (kk >= 0) { S.expanded.add(kk); kk = folders[kk].u; }
    clearSearch(false); afterNav();
  });

  const isGifOnly = !!it.gif && !info;
  ve.animSec.classList.toggle('hidden', !info);
  ve.gifSec.classList.toggle('hidden', !isGifOnly);
  if (isGifOnly) ve.gifMeta.textContent = `共 ${it.gif} 帧动画`;
  ve.staticSec.classList.toggle('hidden', !!info || isGifOnly);
  ve.frameSec.classList.toggle('hidden', !info);

  if (it.list && it.list.length) {
    ve.listSec.classList.remove('hidden');
    ve.listMeta.textContent = `共 ${it.list.length} 项`;
    ve.list.innerHTML = it.list.map((name, idx) => `<div class="item-chip" title="${esc(name)}"><b>${idx + 1}.</b>${esc(name)}</div>`).join('');
  } else {
    ve.listSec.classList.add('hidden');
    ve.list.innerHTML = '';
  }

  $$('#vModeSeg button').forEach(b => { b.classList.toggle('on', b.dataset.vmode === V.mode); b.disabled = !info && b.dataset.vmode === 'anim'; b.style.opacity = (!info && b.dataset.vmode === 'anim') ? .35 : ''; });
  if (info) {
    ve.fw.value = info.fw; ve.fh.value = info.fh;
    renderPresets();
    renderRows();
    renderFrameChips();
    updatePlayBtn();
    const nonEmptyRows = info.rowFrames.filter(r => r.length).length;
    const total = info.rowFrames.reduce((s, r) => s + r.length, 0);
    ve.meta.textContent = `${info.fw}×${info.fh} · ${nonEmptyRows} 行 · 共 ${total} 帧`;
  }
  ve.fps.value = V.fps; ve.fpsVal.textContent = V.fps + ' 帧/秒';
  const rel = it.path;
  const abs = (D.root ? D.root.replace(/\/$/, '') + '/' : '') + rel;
  const rows = [
    ['中文名', esc(it.z)],
  ];
  if (it.desc) rows.push(['内容说明', esc(it.desc)]);
  rows.push(['原文件名', `<span class="mono">${esc(it.n)}</span>`]);
  rows.push(['图片尺寸', `${it.w} × ${it.h} 像素`]);
  if (info) rows.push(['帧信息', `${info.fw} × ${info.fh} · ${info.cols} 列 × ${info.R} 行`]);
  else if (it.gif) rows.push(['动图帧数', `${it.gif} 帧 GIF 动态图`]);
  rows.push(['所属分类', cats[it.c].z]);
  rows.push(['素材包', esc(p.z)]);
  if (p.desc) rows.push(['包内简介', esc(p.desc)]);
  if (p.lic) rows.push(['授权说明', esc(p.lic)]);
  rows.push(['原始路径', `<span class="mono">${esc(rel)}</span>`]);
  ve.info.innerHTML = rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
  ve.open.href = it.url;
  ve.dl.href = it.url;
  ve.dl.setAttribute('download', it.n);
  $('#vCopyPath').onclick = () => copyText(abs, '已复制完整路径');
  $('#vCopyRel').onclick = () => copyText(rel, '已复制相对路径');
  ve.stage.className = 'v-stage bg-' + V.bg;
  $$('#vBgSeg button').forEach(b => b.classList.toggle('on', b.dataset.bg === V.bg));
  ve.gridBtn.classList.toggle('on', V.grid);
}

function sprStyle(it, info, c, r, box) {
  const k = fitScale(info.fw, info.fh, box, box);
  return `width:${Math.round(info.fw * k)}px;height:${Math.round(info.fh * k)}px;background-image:url('${it.url}');background-size:${it.w * k}px ${it.h * k}px;background-position:${-c * info.fw * k}px ${-r * info.fh * k}px`;
}
function renderRows() {
  const info = V.info, it = V.it;
  const multi = !info.v && info.rowFrames.filter(r => r.length).length > 1;
  ve.rowsTitle.classList.toggle('hidden', !multi);
  ve.rows.classList.toggle('hidden', !multi);
  ve.pmSeg.classList.toggle('hidden', !multi);
  $$('button', ve.pmSeg).forEach(b => b.classList.toggle('on', b.dataset.pm === V.pm));
  if (!multi) { ve.rows.innerHTML = ''; return; }
  ve.rows.innerHTML = '';
  const hasCustomSize = overrides.has(it.id);
  info.rowFrames.forEach((cols, r) => {
    if (!cols.length) return;
    const b = h('button', 'row-item' + (V.pm === 'row' && V.row === r ? ' on' : ''));
    b.dataset.r = r;
    const rTitle = (!hasCustomSize && it.rn && it.rn[r]) ? `第 ${r + 1} 行 · ${it.rn[r]}` : `第 ${r + 1} 行`;
    b.title = rTitle;
    b.innerHTML = `<span class="rt"><span class="spr" style="${sprStyle(it, info, cols[0], r, 28)}"></span></span><span class="rl">${esc(rTitle)}</span><span class="rn">${cols.length} 帧</span>`;
    b.onclick = () => selectRow(r);
    ve.rows.appendChild(b);
  });
}
function selectRow(r) {
  V.row = r; V.pm = 'row'; V.fi = 0; V.acc = 0;
  rebuildFrames();
  $$('.row-item', ve.rows).forEach(b => b.classList.toggle('on', +b.dataset.r === r));
  $$('button', ve.pmSeg).forEach(b => b.classList.toggle('on', b.dataset.pm === 'row'));
  const on = $(`.row-item[data-r="${r}"]`, ve.rows); if (on) on.scrollIntoView({ block: 'nearest' });
  renderFrameChips();
  V.dirty = true;
}
function renderFrameChips() {
  const info = V.info, it = V.it;
  ve.frames.innerHTML = '';
  const max = 200;
  V.frames.slice(0, max).forEach(([c, r], i) => {
    const d = h('div', 'frame' + (i === V.fi ? ' on' : ''));
    d.dataset.i = i;
    d.innerHTML = `<span class="spr" style="${sprStyle(it, info, c, r, 32)}"></span><i>${i + 1}</i>`;
    d.onclick = () => { V.fi = i; V.playing = false; updatePlayBtn(); updateFrameChip(); V.dirty = true; };
    ve.frames.appendChild(d);
  });
}
function updateFrameChip() {
  const prev = $('.frame.on', ve.frames); if (prev) prev.classList.remove('on');
  const cur = ve.frames.children[V.fi]; if (cur) { cur.classList.add('on'); }
}
function updatePlayBtn() { ve.play.innerHTML = icon(V.playing ? 'pause' : 'play'); }
function renderPresets() {
  const info = V.info, it = V.it;
  const opts = [16, 24, 32, 48, 64, 80, 96, 112, 128].filter(n => n <= Math.max(it.w, it.h));
  ve.presets.innerHTML = '';
  opts.forEach(n => {
    const b = h('button', info.fw === n && info.fh === n ? 'on' : '', `${n}×${n}`);
    b.onclick = () => applyFrameSize(n, n);
    ve.presets.appendChild(b);
  });
  if (it.h <= 144 && it.w > it.h) {
    const b = h('button', info.fw === it.h && info.fh === it.h ? 'on' : '', '单行正方形');
    b.onclick = () => applyFrameSize(it.h, it.h);
    ve.presets.appendChild(b);
  }
}

/* ---------- 手动帧尺寸 ---------- */
function detectFilled(img, fw, fh, cols, R) {
  try {
    const cv = document.createElement('canvas');
    cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    const c2 = cv.getContext('2d', { willReadFrequently: true });
    c2.drawImage(img, 0, 0);
    const data = c2.getImageData(0, 0, cv.width, cv.height).data;
    const W = cv.width;
    const rows = [];
    for (let r = 0; r < R; r++) {
      const list = [];
      for (let c = 0; c < cols; c++) {
        let filled = false;
        for (let y = r * fh; y < (r + 1) * fh && !filled; y++) {
          let p = (y * W + c * fw) * 4 + 3;
          for (let x = 0; x < fw; x++, p += 4) if (data[p] > 8) { filled = true; break; }
        }
        if (filled) list.push(c);
      }
      rows.push(list);
    }
    return rows;
  } catch (e) { return null; }
}
function applyFrameSize(fw, fh) {
  const it = V.it;
  fw = clamp(Math.round(fw) || 1, 1, it.w); fh = clamp(Math.round(fh) || 1, 1, it.h);
  const cols = Math.max(1, Math.floor(it.w / fw)), R = Math.max(1, Math.floor(it.h / fh));
  let rowFrames = V.img ? detectFilled(V.img, fw, fh, cols, R) : null;
  if (!rowFrames) rowFrames = Array.from({ length: R }, () => Array.from({ length: cols }, (_, i) => i));
  const info = { fw, fh, cols, R, rowFrames, v: cols === 1 && R > 1 };
  overrides.set(it.id, info);
  ve.gif.classList.add('hidden');
  V.info = info; V.mode = 'anim'; V.pm = 'row'; V.row = defaultRow(info); V.fi = 0; V.playing = true;
  rebuildFrames(); renderViewerSide(); fitView(false);
}
ve.fw.addEventListener('change', () => applyFrameSize(+ve.fw.value, +ve.fh.value));
ve.fh.addEventListener('change', () => applyFrameSize(+ve.fw.value, +ve.fh.value));
$('#vFrameAuto').onclick = () => {
  overrides.delete(V.it.id);
  if (!V.it.a) {
    V.info = null; V.mode = 'sheet';
    if (V.it.gif) { ve.gif.src = V.it.url; ve.gif.classList.remove('hidden'); }
    rebuildFrames(); renderViewerSide(); fitView(false); toast('已恢复默认视图'); return;
  }
  V.info = animInfo(V.it); V.mode = 'anim'; V.pm = 'row'; V.row = defaultRow(V.info); V.fi = 0;
  rebuildFrames(); renderViewerSide(); fitView(false); toast('已恢复默认帧识别');
};
$('#vForceAnim').onclick = () => {
  const it = V.it;
  let fw, fh;
  if (it.w === 160 && it.h === 160) fw = fh = 16;
  else if (it.w > it.h && it.w % it.h === 0) fw = fh = it.h;
  else if (it.h > it.w && it.h % it.w === 0) fw = fh = it.w;
  else { const n = [16, 32, 48, 64].find(n => it.w % n === 0 && it.h % n === 0 && (it.w > n || it.h > n)); fw = fh = n || Math.min(it.w, it.h); }
  applyFrameSize(fw, fh);
};

/* ---------- 控件 ---------- */
ve.play.onclick = () => togglePlay();
function togglePlay() { if (!V.info) return; V.playing = !V.playing; V.acc = 0; updatePlayBtn(); }
function stepFrame(d) { if (!V.info || !V.frames.length) return; V.playing = false; updatePlayBtn(); V.fi = (V.fi + d + V.frames.length) % V.frames.length; updateFrameChip(); V.dirty = true; }
$('#vStepPrev').onclick = () => stepFrame(-1);
$('#vStepNext').onclick = () => stepFrame(1);
ve.fps.addEventListener('input', () => { V.fps = +ve.fps.value; ve.fpsVal.textContent = V.fps + ' 帧/秒'; store.set('fps', V.fps); });
$$('button', ve.pmSeg).forEach(b => b.onclick = () => {
  V.pm = b.dataset.pm; V.fi = 0; rebuildFrames();
  $$('button', ve.pmSeg).forEach(x => x.classList.toggle('on', x === b));
  $$('.row-item', ve.rows).forEach(x => x.classList.toggle('on', V.pm === 'row' && +x.dataset.r === V.row));
  renderFrameChips(); V.dirty = true;
});
$$('#vModeSeg button').forEach(b => b.onclick = () => setVMode(b.dataset.vmode));
function setVMode(m) {
  if (m === 'anim' && !V.info) return;
  V.mode = m;
  $$('#vModeSeg button').forEach(b => b.classList.toggle('on', b.dataset.vmode === m));
  fitView(false);
}
$$('#vBgSeg button').forEach(b => b.onclick = () => {
  V.bg = b.dataset.bg; store.set('vbg', V.bg);
  ve.stage.className = 'v-stage bg-' + V.bg;
  $$('#vBgSeg button').forEach(x => x.classList.toggle('on', x === b));
  V.dirty = true;
});
ve.gridBtn.onclick = () => { V.grid = !V.grid; store.set('vgrid', V.grid); ve.gridBtn.classList.toggle('on', V.grid); V.dirty = true; };
ve.star.onclick = () => toggleFav();
function toggleFav() {
  const it = V.it; if (!it) return;
  if (S.fav.has(it.path)) { S.fav.delete(it.path); toast('已取消收藏'); } else { S.fav.add(it.path); toast('已加入收藏 ★'); }
  saveFav(); ve.star.classList.toggle('on', isFav(it));
  if (S.mode === 'fav') renderNav();
  const card = $(`.card[data-id="${it.id}"]`);
  if (card) { const d = $('.fav-dot', card); if (isFav(it) && !d) card.appendChild(h('i', 'fav-dot ico', iconSvg('star'))); else if (!isFav(it) && d) d.remove(); }
}
$('#vClose').onclick = closeViewer;
$('#vBackdrop').onclick = closeViewer;
ve.prev.onclick = () => navViewer(-1);
ve.next.onclick = () => navViewer(1);

/* ---------- 画布：视图变换 ---------- */
function contentSize() {
  if (V.mode === 'anim' && V.info) return [V.info.fw, V.info.fh];
  return [V.it.w, V.it.h];
}
function stageSize() { return [ve.stage.clientWidth, ve.stage.clientHeight]; }
function fitView(instant) {
  if (!V.it) return;
  const [w, hh] = contentSize();
  const [W, H] = stageSize();
  const padX = 120, padY = 140;
  let s = Math.min((W - padX) / w, (H - padY) / hh);
  if (s >= 1) s = Math.floor(s);
  s = clamp(s, 0.05, V.mode === 'anim' ? 14 : 12);
  const x = Math.round((W - w * s) / 2), y = Math.round((H - hh * s) / 2);
  V.tgt = { s, x, y };
  if (instant) V.cur = { ...V.tgt };
  V.dirty = true;
}
function zoomAt(ns, px, py, instant) {
  ns = clamp(ns, 0.05, 64);
  const t = V.tgt;
  const k = ns / t.s;
  V.tgt = { s: ns, x: px - (px - t.x) * k, y: py - (py - t.y) * k };
  if (instant) V.cur = { ...V.tgt };
  V.dirty = true;
  scheduleSnap(px, py);
}
function scheduleSnap(px, py) {
  clearTimeout(V.snapT);
  V.snapT = setTimeout(() => {
    const s = V.tgt.s;
    if (s >= 1 && Math.abs(s - Math.round(s)) > 0.01) zoomAtNoSnap(Math.round(s), px, py);
  }, 220);
}
function zoomAtNoSnap(ns, px, py) {
  const t = V.tgt, k = ns / t.s;
  V.tgt = { s: ns, x: px - (px - t.x) * k, y: py - (py - t.y) * k };
  V.dirty = true;
}
const ZSTEPS = [0.1, 0.125, 0.25, 0.333, 0.5, 0.667, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 48, 64];
function zoomStep(d) {
  const s = V.tgt.s;
  let ns;
  if (d > 0) ns = ZSTEPS.find(z => z > s + 1e-3) || 64;
  else ns = [...ZSTEPS].reverse().find(z => z < s - 1e-3) || 0.1;
  const [W, H] = stageSize();
  zoomAtNoSnap(ns, W / 2, H / 2);
}
function viewerWheelZoom(e) {
  const r = ve.stage.getBoundingClientRect();
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  const f = Math.exp(-dy * 0.006);
  zoomAt(V.tgt.s * f, e.clientX - r.left, e.clientY - r.top);
}
ve.stage.addEventListener('wheel', (e) => {
  if (e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  const m = e.deltaMode === 1 ? 16 : 1;
  V.tgt.x -= e.deltaX * m; V.tgt.y -= e.deltaY * m;
  V.cur.x -= e.deltaX * m; V.cur.y -= e.deltaY * m;
  V.dirty = true;
}, { passive: false });
let drag = null;
ve.stage.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button, .v-toolbar, .v-zoombar')) return;
  drag = { x: e.clientX, y: e.clientY, tx: V.tgt.x, ty: V.tgt.y, moved: false };
  ve.stage.setPointerCapture(e.pointerId);
  ve.stage.classList.add('dragging');
});
ve.stage.addEventListener('pointermove', (e) => {
  const r = ve.stage.getBoundingClientRect();
  if (drag) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
    V.tgt.x = drag.tx + dx; V.tgt.y = drag.ty + dy;
    V.cur.x = V.tgt.x; V.cur.y = V.tgt.y;
    V.dirty = true;
  } else if (V.mode === 'sheet' && V.info) {
    const cell = cellAt(e.clientX - r.left, e.clientY - r.top);
    const key = cell ? cell.join(',') : null;
    if (key !== (V.hoverCell && V.hoverCell.join(','))) { V.hoverCell = cell; V.dirty = true; }
  }
});
ve.stage.addEventListener('pointerup', (e) => {
  const r = ve.stage.getBoundingClientRect();
  if (drag && !drag.moved && V.mode === 'sheet' && V.info) {
    const cell = cellAt(e.clientX - r.left, e.clientY - r.top);
    if (cell) {
      const [c, row] = cell;
      if (!V.info.v && V.info.rowFrames[row] && V.info.rowFrames[row].length) {
        selectRow(row);
        const i = V.frames.findIndex(f => f[0] === c);
        if (i >= 0) { V.fi = i; updateFrameChip(); }
      } else if (V.info.v) {
        const i = V.frames.findIndex(f => f[0] === c && f[1] === row);
        if (i >= 0) { V.fi = i; updateFrameChip(); }
      }
      V.dirty = true;
    }
  }
  drag = null;
  ve.stage.classList.remove('dragging');
});
ve.stage.addEventListener('pointerleave', () => { if (V.hoverCell) { V.hoverCell = null; V.dirty = true; } });
ve.stage.addEventListener('dblclick', (e) => {
  if (e.target.closest('button')) return;
  if (V.mode === 'sheet' && V.info) { setVMode('anim'); return; }
  const r = ve.stage.getBoundingClientRect();
  const s = V.tgt.s;
  const [w, hh] = contentSize(); const [W, H] = stageSize();
  const fitS = Math.min((W - 120) / w, (H - 140) / hh);
  if (Math.abs(s - Math.max(1, Math.floor(fitS))) < 0.01) zoomAtNoSnap(Math.min(64, s * 2), e.clientX - r.left, e.clientY - r.top);
  else fitView(false);
});
function cellAt(px, py) {
  const info = V.info, c = V.cur;
  const ix = (px - c.x) / c.s, iy = (py - c.y) / c.s;
  if (ix < 0 || iy < 0 || ix >= V.it.w || iy >= V.it.h) return null;
  const col = Math.floor(ix / info.fw), row = Math.floor(iy / info.fh);
  if (col >= info.cols || row >= info.R) return null;
  return [col, row];
}
$('#vZoomIn').onclick = () => zoomStep(1);
$('#vZoomOut').onclick = () => zoomStep(-1);
$('#vFit').onclick = () => fitView(false);
ve.zoomVal.onclick = () => {
  const [W, H] = stageSize();
  if (Math.abs(V.tgt.s - 1) < 0.01) fitView(false); else zoomAtNoSnap(1, W / 2, H / 2);
};

/* ---------- 画布：绘制 ---------- */
function drawViewer() {
  const cv = ve.canvas;
  const dpr = window.devicePixelRatio || 1;
  const [W, H] = stageSize();
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (!V.img || !V.it) return;
  const { s, x, y } = V.cur;
  const info = V.info;
  const lightBg = V.bg === 'light';
  const lineCol = lightBg ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.10)';

  if (V.it.gif && !info) {
    ve.gif.classList.toggle('smooth', s < 0.5);
    ve.gif.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (V.grid && s >= 12) {
      ctx.strokeStyle = lightBg ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < V.it.w; i++) { const xx = Math.round(x + i * s) + 0.5; ctx.moveTo(xx, y); ctx.lineTo(xx, y + V.it.h * s); }
      for (let j = 1; j < V.it.h; j++) { const yy = Math.round(y + j * s) + 0.5; ctx.moveTo(x, yy); ctx.lineTo(x + V.it.w * s, yy); }
      ctx.stroke();
    }
    const pctGif = Math.round(V.tgt.s * 100);
    ve.zoomVal.textContent = pctGif >= 1000 ? Math.round(V.tgt.s) + '×' : pctGif + '%';
    return;
  }

  ctx.imageSmoothingEnabled = s < 1;
  ctx.imageSmoothingQuality = 'high';
  if (V.mode === 'anim' && info && V.frames.length) {
    const [c, r] = V.frames[V.fi] || V.frames[0];
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * x, dpr * y);
    ctx.drawImage(V.img, c * info.fw, r * info.fh, info.fw, info.fh, 0, 0, info.fw, info.fh);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (V.grid) {
      ctx.strokeStyle = lineCol; ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(Math.round(x) - 0.5, Math.round(y) - 0.5, Math.round(info.fw * s) + 1, Math.round(info.fh * s) + 1);
      ctx.setLineDash([]);
      if (s >= 12) {
        ctx.strokeStyle = lightBg ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.045)';
        ctx.beginPath();
        for (let i = 1; i < info.fw; i++) { const xx = Math.round(x + i * s) + 0.5; ctx.moveTo(xx, y); ctx.lineTo(xx, y + info.fh * s); }
        for (let j = 1; j < info.fh; j++) { const yy = Math.round(y + j * s) + 0.5; ctx.moveTo(x, yy); ctx.lineTo(x + info.fw * s, yy); }
        ctx.stroke();
      }
    }
  } else {
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * x, dpr * y);
    ctx.drawImage(V.img, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (info) {
      const fw = info.fw * s, fh = info.fh * s;
      if (!info.v && V.pm === 'row') {
        ctx.fillStyle = 'rgba(255, 204, 77, .10)';
        ctx.fillRect(x, y + V.row * fh, info.cols * fw, fh);
      }
      if (V.grid) {
        ctx.strokeStyle = lineCol; ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i <= info.cols; i++) { const xx = Math.round(x + i * fw) + 0.5; ctx.moveTo(xx, y); ctx.lineTo(xx, y + info.R * fh); }
        for (let j = 0; j <= info.R; j++) { const yy = Math.round(y + j * fh) + 0.5; ctx.moveTo(x, yy); ctx.lineTo(x + info.cols * fw, yy); }
        ctx.stroke();
      }
      if (V.hoverCell) {
        const [hc, hr] = V.hoverCell;
        ctx.strokeStyle = 'rgba(95, 227, 192, .9)'; ctx.lineWidth = 2;
        ctx.strokeRect(Math.round(x + hc * fw) + 1, Math.round(y + hr * fh) + 1, Math.round(fw) - 2, Math.round(fh) - 2);
      }
      const f = V.frames[V.fi];
      if (f) {
        ctx.strokeStyle = '#ffcc4d'; ctx.lineWidth = 2;
        ctx.strokeRect(Math.round(x + f[0] * fw) + 1, Math.round(y + f[1] * fh) + 1, Math.round(fw) - 2, Math.round(fh) - 2);
      }
    } else if (V.grid && s >= 12) {
      ctx.strokeStyle = lightBg ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.045)'; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < V.it.w; i++) { const xx = Math.round(x + i * s) + 0.5; ctx.moveTo(xx, y); ctx.lineTo(xx, y + V.it.h * s); }
      for (let j = 1; j < V.it.h; j++) { const yy = Math.round(y + j * s) + 0.5; ctx.moveTo(x, yy); ctx.lineTo(x + V.it.w * s, yy); }
      ctx.stroke();
    }
  }
  const pct = Math.round(V.tgt.s * 100);
  ve.zoomVal.textContent = pct >= 1000 ? Math.round(V.tgt.s) + '×' : pct + '%';
}

/* ----------------------------------------------------------
   主循环
   ---------------------------------------------------------- */
let lastT = performance.now(), gridAcc = 0;
function loop(t) {
  requestAnimationFrame(loop);
  const dt = Math.min(100, t - lastT); lastT = t;
  if (!V.open) {
    gridAcc += dt;
    if (gridAcc >= 125) {
      gridAcc %= 125;
      if (S.playAll) G.anims.forEach(stepAnim);
      else if (hoverAnim) stepAnim(hoverAnim);
    }
  }
  if (!V.open) return;
  if (V.playing && V.info && V.frames.length > 1 && V.img) {
    V.acc += dt;
    const step = 1000 / V.fps;
    if (V.acc >= step) {
      const n = Math.floor(V.acc / step); V.acc -= n * step;
      V.fi = (V.fi + n) % V.frames.length;
      updateFrameChip();
      V.dirty = true;
    }
  }
  const c = V.cur, g = V.tgt;
  const ds = Math.abs(g.s - c.s), dx = Math.abs(g.x - c.x), dy = Math.abs(g.y - c.y);
  if (ds > 1e-4 || dx > 0.05 || dy > 0.05) {
    const k = 1 - Math.pow(0.0005, dt / 1000 * 1.6);
    const ls = Math.log(c.s) + (Math.log(g.s) - Math.log(c.s)) * k;
    const ns = Math.exp(ls);
    const ratio = (ns - c.s) / ((g.s - c.s) || 1);
    if (ds > 1e-4) { c.x += (g.x - c.x) * ratio; c.y += (g.y - c.y) * ratio; c.s = ns; }
    else { c.x += (g.x - c.x) * k; c.y += (g.y - c.y) * k; }
    if (Math.abs(g.s - c.s) < 1e-4 && Math.abs(g.x - c.x) < 0.3 && Math.abs(g.y - c.y) < 0.3) { V.cur = { ...g }; }
    V.dirty = true;
  }
  if (V.dirty) { V.dirty = false; drawViewer(); }
}
requestAnimationFrame(loop);
new ResizeObserver(() => { if (V.open) { V.dirty = true; } }).observe(ve.stage);

/* ----------------------------------------------------------
   键盘
   ---------------------------------------------------------- */
document.addEventListener('keydown', (e) => {
  const inInput = e.target.matches('input[type=text], input[type=number], textarea');
  if ((e.ctrlKey || e.metaKey) && ['=', '+', '-', '0'].includes(e.key)) {
    e.preventDefault();
    if (V.open) { if (e.key === '0') fitView(false); else zoomStep(e.key === '-' ? -1 : 1); }
    else { if (e.key === '0') setThumb(148, el.gridWrap.clientHeight / 2); else setThumb(S.thumb * (e.key === '-' ? 1 / 1.2 : 1.2), el.gridWrap.clientHeight / 2); }
    return;
  }
  if (V.open) {
    if (inInput) { if (e.key === 'Escape') e.target.blur(); return; }
    const ae = document.activeElement;
    if (ae && (ae.tagName === 'BUTTON' || ae.tagName === 'A' || (ae.tagName === 'INPUT' && ae.type === 'range'))) ae.blur();
    switch (e.key) {
      case 'Escape': closeViewer(); break;
      case 'ArrowLeft': navViewer(-1); e.preventDefault(); break;
      case 'ArrowRight': navViewer(1); e.preventDefault(); break;
      case 'ArrowUp': case 'ArrowDown': {
        e.preventDefault();
        if (!V.info || V.info.v) break;
        const rows = V.info.rowFrames.map((r, i) => r.length ? i : -1).filter(i => i >= 0);
        const p = rows.indexOf(V.row);
        const n = rows[clamp(p + (e.key === 'ArrowUp' ? -1 : 1), 0, rows.length - 1)];
        if (n != null) selectRow(n);
        break;
      }
      case ' ': e.preventDefault(); togglePlay(); break;
      case ',': stepFrame(-1); break;
      case '.': stepFrame(1); break;
      case 'g': case 'G': ve.gridBtn.click(); break;
      case 'f': case 'F': fitView(false); break;
      case 's': case 'S': toggleFav(); break;
      case 'Tab': e.preventDefault(); if (V.info) setVMode(V.mode === 'anim' ? 'sheet' : 'anim'); break;
      case '=': case '+': zoomStep(1); break;
      case '-': zoomStep(-1); break;
      case '1': { const [W, H] = stageSize(); zoomAtNoSnap(1, W / 2, H / 2); break; }
    }
    return;
  }
  if (inInput) return;
  if (e.key === '/') { e.preventDefault(); el.search.focus(); el.search.select(); }
  else if (e.key === 'Escape' && S.query) clearSearch();
});

/* ----------------------------------------------------------
   启动
   ---------------------------------------------------------- */
updateZoomUI();
renderNav();
refresh();
})();
