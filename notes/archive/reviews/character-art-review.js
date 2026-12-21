const groups = [
  { id: 'flow', title: '占用內容空間', modes: [
    { id: 'inline', title: '行內角色', detail: '小圖與標題或標籤並列，跟隨文字排版。', mode: 'flow', layout: 'inline', anchor: 'left-center', size: 48 },
    { id: 'side', title: '左右側欄', detail: '角色有專屬欄位，內容區依可用寬度縮排。', mode: 'flow', layout: 'side', anchor: 'right-center', size: 136 },
    { id: 'stack', title: '上下排列', detail: '角色與內容上下排列，適合窄版、空狀態及通知。', mode: 'flow', layout: 'stack', anchor: 'top-center', size: 84 },
    { id: 'banner', title: '橫幅裁切', detail: '在頂部或底部建立圖片區，適合對話標頭與作品卡。', mode: 'flow', layout: 'banner', anchor: 'top-center', size: 90, fit: 'cover' },
  ] },
  { id: 'background', title: '背景化', modes: [
    { id: 'watermark', title: '浮水印', detail: '低透明度角色位於內容下方，保留原元件尺寸。', mode: 'background', anchor: 'center', size: 236, opacity: 17 },
    { id: 'cover', title: '滿版背景', detail: '放大裁切成場景背景，使用遮罩保持內容可讀。', mode: 'background', anchor: 'top-center', opacity: 76, fit: 'cover', scrim: 72 },
    { id: 'fade', title: '側邊漸隱', detail: '角色在邊緣較清晰，往內容方向逐漸透明。', mode: 'background', anchor: 'right-center', size: 230, opacity: 84, scrim: 10 },
    { id: 'silhouette', title: '角色輪廓遮罩', detail: '使用透明立繪的輪廓染色，形成單色背景標記。', mode: 'background', anchor: 'right-center', size: 220, opacity: 15 },
    { id: 'pattern', title: '平鋪圖案', detail: '角色轉成低透明度重複背景，適合大面積容器。', mode: 'background', anchor: 'center', size: 74, opacity: 13 },
  ] },
  { id: 'overlay', title: '疊放與邊界', modes: [
    { id: 'badge', title: '角落徽飾', detail: '小尺寸角色疊放在元件角落，與內容空間分開。', mode: 'overlay', anchor: 'top-right', size: 72, x: -7, y: 6, safe: true },
    { id: 'peek', title: '框內探出', detail: '角色超出邊緣的部分被裁切，可控制露出比例。', mode: 'overlay', anchor: 'right-center', size: 142, visible: 62, safe: true },
    { id: 'overhang', title: '跨框立繪', detail: '角色可超出容器上緣或側邊，保留操作區空間。', mode: 'overlay', anchor: 'top-right', size: 122, x: 12, y: -38, overflow: 'visible', safe: true },
    { id: 'hang', title: '上緣懸掛', detail: '上緣錨定配合旋轉或懸掛姿勢素材。', mode: 'overlay', anchor: 'top-right', size: 108, y: -30, rotation: 180, overflow: 'visible', safe: true },
    { id: 'perch', title: '下緣依附', detail: '向下方偏移，呈現坐在邊界或抓住底框的效果。', mode: 'overlay', anchor: 'bottom-right', size: 104, y: 27, overflow: 'visible', safe: true },
  ] },
  { id: 'composition', title: '複合與元件特定配置', modes: [
    { id: 'stage', title: '舞台型側屏', detail: '角色在面板外獨立配置，外層共同保留可用空間。', mode: 'stage', anchor: 'right-center', size: 158, y: 12, overflow: 'visible' },
    { id: 'slot', title: '替代視覺指示器', detail: '角色用於 Loading 的視覺指示部位，文字狀態照常保留。', mode: 'slot', size: 68 },
    { id: 'portrait-button', title: '角色圖示按鈕', detail: '角色成為圖示按鈕的視覺主體，原生 button 與名稱仍保留。', mode: 'slot', size: 52 },
    { id: 'follow', title: '跟隨元件動態錨點', detail: '角色跟著 Progress 的目前值移動，滑動可直接比較。', mode: 'anchor', size: 48 },
    { id: 'multi', title: '多層角色組合', detail: '同一元件同時有淡色背景角色與前景角落角色。', mode: 'overlay', anchor: 'top-right', size: 80, x: -4, y: 4, safe: true },
  ] },
];
const modes = groups.flatMap(group => group.modes);
const base = { anchor: 'right-center', size: 100, opacity: 100, x: 0, y: 0, visible: 100, rotation: 0, fit: 'contain', overflow: 'clip', scrim: 0, safe: false };
const anchors = [
  ['top-left', '左上', 0, 0], ['top-center', '上方置中', 50, 0], ['top-right', '右上', 100, 0],
  ['left-center', '左側置中', 0, 50], ['center', '正中央', 50, 50], ['right-center', '右側置中', 100, 50],
  ['bottom-left', '左下', 0, 100], ['bottom-center', '下方置中', 50, 100], ['bottom-right', '右下', 100, 100],
];
const $ = id => document.getElementById(id);
const themeSelect = $('review-theme');
const artSelect = $('review-art');
const componentSelect = $('review-component');
const widthSelect = $('review-width');
const gallery = $('review-gallery');
const inspector = $('inspector-preview');
const fields = ['anchor', 'size', 'opacity', 'x', 'y', 'visible', 'rotation', 'fit', 'overflow', 'scrim', 'safe'];
const rangeFields = ['size', 'opacity', 'x', 'y', 'visible', 'rotation', 'scrim'];
const preset = id => ({ ...base, ...modes.find(mode => mode.id === id) });
let selected = preset('side');
let customUrl;
const sampleState = new Map();

function initialTheme() {
  let saved;
  try { saved = localStorage.getItem('moe-ui.site-theme'); } catch { /* 靜態檔案可能停用儲存。 */ }
  const id = new URLSearchParams(location.search).get('theme') || saved;
  return Array.from(themeSelect.options).some(option => option.value === id) ? id : 'slice-of-life';
}

themeSelect.value = initialTheme();
artSelect.value = themeSelect.value === 'gothic-lolita' ? '../../../docs/assets/librarian.webp'
  : themeSelect.value.startsWith('observatory') ? '../../../docs/assets/curator.webp' : '../../../docs/assets/cafe-character.webp';

function setThemePreference() {
  try {
    localStorage.setItem('moe-ui.site-theme', themeSelect.value);
    const url = new URL(location.href);
    url.searchParams.set('theme', themeSelect.value);
    history.replaceState(history.state, '', url);
  } catch { /* file:// 環境可能限制寫入。 */ }
  for (const link of document.querySelectorAll('[data-theme-link]')) {
    const url = new URL(link.href, location.href);
    url.searchParams.set('theme', themeSelect.value);
    link.href = url.href;
  }
}

function artSource() {
  return artSelect.value === 'custom' ? customUrl : artSelect.value;
}
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function image(src = artSource()) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.draggable = false;
  return img;
}
function part(node, name) {
  node.dataset.moePart = name;
  node.dataset.moeOwner = themeSelect.value;
  return node;
}
function button(label, action, variant = 'secondary') {
  const node = part(element('button', '', ''), 'button');
  node.type = 'button';
  node.dataset.variant = variant;
  node.dataset.size = 'sm';
  node.append(part(element('span', '', label), 'button-content'));
  if (action) node.addEventListener('click', action);
  return node;
}

function modeEdge(anchor) {
  if (anchor.startsWith('top')) return 'top';
  if (anchor.startsWith('bottom')) return 'bottom';
  if (anchor.startsWith('left')) return 'left';
  return 'right';
}
function safeEdge(anchor) {
  if (anchor.endsWith('left') || anchor.startsWith('left')) return 'left';
  if (anchor.endsWith('right') || anchor.startsWith('right')) return 'right';
  return modeEdge(anchor);
}
function configure(node, config) {
  const [, , x, y] = anchors.find(a => a[0] === config.anchor) || anchors[4];
  const hidden = 100 - config.visible;
  let cropX = 0, cropY = 0;
  if (x === 0) cropX = -hidden;
  else if (x === 100) cropX = hidden;
  else if (y === 0) cropY = -hidden;
  else if (y === 100) cropY = hidden;
  const declarations = {
    '--art-size': `${config.size}px`, '--art-opacity': config.opacity / 100, '--art-rotation': `${config.rotation}deg`,
    '--art-offset-x': `${config.x}px`, '--art-offset-y': `${config.y}px`,
    '--art-fit': config.fit, '--art-scrim': `${config.scrim}%`,
    '--anchor-x': `${x}%`, '--anchor-y': `${y}%`, '--anchor-shift-x': `${-x}%`, '--anchor-shift-y': `${-y}%`,
    '--crop-x': `${cropX}%`, '--crop-y': `${cropY}%`, '--art-position': `${x}% ${y}%`,
    '--art-mask': x === 0 ? 'linear-gradient(to left, transparent, black 55%)' : 'linear-gradient(to right, transparent, black 55%)',
    '--art-url': `url(${JSON.stringify(new URL(artSource(), location.href).href)})`,
  };
  for (const [key, value] of Object.entries(declarations)) node.style.setProperty(key, String(value));
}

function flowArt(className = 'review-art-flow') {
  const node = element('div', className);
  node.setAttribute('aria-hidden', 'true');
  node.append(image());
  return node;
}
function layer(config, layerMode, layerName = 'behind', src = artSource()) {
  const node = element('div', 'review-art-layer');
  node.dataset.mode = layerMode;
  node.dataset.layer = layerName;
  node.dataset.overflow = config.overflow;
  node.dataset.scrim = String(config.scrim > 0);
  node.setAttribute('aria-hidden', 'true');
  if (!['pattern','silhouette'].includes(layerMode)) node.append(image(src));
  configure(node, config);
  return node;
}

function formContent(body, state) {
  const label = element('label', '', '作品名稱');
  const group = part(element('span', ''), 'input');
  group.dataset.size = 'sm';
  const input = part(element('input', ''), 'input-control');
  input.value = state.name ?? '午後咖啡館';
  input.addEventListener('input', () => { state.name = input.value; });
  group.append(input);
  label.append(group); body.append(label);
  const status = element('p', '', state.message || '設定作品的顯示名稱。');
  status.setAttribute('role', 'status');
  const actions = element('div', 'review-actions');
  actions.append(button('取消', () => { input.value = '午後咖啡館'; state.name = input.value; state.message = '已還原名稱。'; status.textContent = state.message; }),
    button('儲存', () => { state.message = '已儲存 ' + (input.value.trim() || '作品'); status.textContent = state.message; }, 'primary'));
  body.append(status, actions);
}

function sampleBody(component, state) {
  const body = element('div', 'review-body');
  const header = element('div', 'review-sample-header');
  const title = component === 'dialog' ? '編輯作品' : component === 'card' ? '午後咖啡館' : component === 'alert' ? '收藏紀錄已更新' : '作品分頁';
  header.append(element('h4', '', title));
  body.append(header);
  if (component === 'dialog') formContent(body, state);
  else if (component === 'compact') {
    const controls = element('div', 'review-mini-controls');
    const status = element('p', '', '目前第 ' + (state.page || 1) + ' 頁');
    status.setAttribute('role','status');
    const update = next => {
      state.page = Math.max(1, Math.min(3, next));
      status.textContent = '目前第 ' + state.page + ' 頁';
      for (const node of controls.querySelectorAll('[data-page]')) {
        const active = Number(node.dataset.page) === state.page;
        node.dataset.variant = active ? 'primary' : 'quiet';
        if (active) node.setAttribute('aria-current', 'page'); else node.removeAttribute('aria-current');
      }
    };
    const prev = button('‹', () => update((state.page || 1) - 1), 'quiet'); prev.setAttribute('aria-label', '上一頁'); controls.append(prev);
    for (let page = 1; page <= 3; page++) { const node = button(String(page), () => update(page), 'quiet'); node.dataset.page = page; controls.append(node); }
    const next = button('›', () => update((state.page || 1) + 1), 'quiet'); next.setAttribute('aria-label','下一頁'); controls.append(next);
    update(state.page || 1);
    body.append(controls, status);
  } else {
    body.append(element('p', '', component === 'card' ? '日常戀愛 ADV · 2026 年' : '已同步 3 筆作品資料。'));
    const actions = element('div', 'review-actions');
    const activeText = component === 'card' ? '已收藏' : '已查看';
    const action = button(state.saved ? activeText : component === 'card' ? '加入收藏' : '查看清單', () => {
      state.saved = !state.saved;
      action.querySelector('[data-moe-part="button-content"]').textContent = state.saved ? activeText : component === 'card' ? '加入收藏' : '查看清單';
    }, 'primary');
    actions.append(action);
    body.append(actions);
  }
  return { body, header };
}

function renderFollow(surface, state) {
  surface.dataset.component = 'card';
  const body = element('div', 'review-body');
  const title = element('div', 'review-sample-header'); title.append(element('h4', '', '同步作品'));
  const track = element('div', 'review-follow');
  track.setAttribute('role','progressbar'); track.setAttribute('aria-label','同步進度');
  track.setAttribute('aria-valuemin','0'); track.setAttribute('aria-valuemax','100');
  const fill = element('div', 'review-follow-fill');
  const art = element('div', 'review-follow-art'); art.append(image()); art.setAttribute('aria-hidden','true');
  track.append(fill, art);
  const slider = element('input', 'review-follow-slider'); slider.type = 'range'; slider.min = 0; slider.max = 100; slider.value = state.progress ?? 42;
  slider.setAttribute('aria-label','調整同步進度');
  const label = element('p');
  const update = () => { state.progress = Number(slider.value); track.style.setProperty('--progress', state.progress + '%'); track.setAttribute('aria-valuenow', String(state.progress)); label.textContent = state.progress + '% 已完成'; };
  slider.addEventListener('input', update); update(); body.append(title, track, slider, label); surface.append(body);
}

function renderPreview(container, config, key) {
  const component = componentSelect.value;
  const stateKey = key + ':' + component;
  const state = sampleState.get(stateKey) ?? {};
  sampleState.set(stateKey, state);
  const preview = element('div', 'review-preview moe-theme');
  preview.dataset.moeTheme = themeSelect.value;
  preview.dataset.width = widthSelect.value;
  const object = element('div', 'review-object');
  configure(object, config);
  const surface = element('div', 'review-surface');
  surface.dataset.component = component;
  object.append(surface);
  if (config.mode === 'anchor') renderFollow(surface, state);
  else if (config.id === 'portrait-button') {
    surface.dataset.component = 'slot';
    const body = element('div','review-body');
    body.style.justifyItems = 'center';
    const action = button(state.saved ? '已收藏' : '加入收藏', null, 'quiet');
    action.classList.add('review-portrait-button');
    action.prepend(flowArt());
    action.setAttribute('aria-pressed',String(Boolean(state.saved)));
    action.addEventListener('click',()=>{
      state.saved=!state.saved;
      action.setAttribute('aria-pressed',String(state.saved));
      action.querySelector('[data-moe-part="button-content"]').textContent=state.saved?'已收藏':'加入收藏';
    });
    body.append(action,element('p','','保留可辨識的操作名稱與鍵盤焦點。')); surface.append(body);
  } else if (config.mode === 'slot') {
    surface.dataset.component = 'slot'; surface.dataset.layout = 'slot';
    const body = element('div','review-body');
    body.append(element('h4','', '正在整理收藏'), element('p','', '角色代替 spinner，保留載入文字。'));
    body.setAttribute('role','status'); surface.append(flowArt(), body);
  } else {
    const { body, header } = sampleBody(component, state);
    const edge = modeEdge(config.anchor);
    surface.dataset.edge = edge;
    if (config.mode === 'flow') {
      surface.dataset.layout = config.layout;
      if (config.layout === 'inline') { header.prepend(flowArt()); surface.append(body); }
      else if (config.layout === 'banner') {
        const banner = element('div','review-banner'); banner.append(image()); banner.setAttribute('aria-hidden','true');
        if (edge === 'bottom') surface.append(body,banner); else surface.append(banner,body);
      } else surface.append(body, flowArt());
    } else if (config.mode === 'stage') {
      object.dataset.layout = 'stage'; object.dataset.edge = edge;
      surface.append(body); object.append(flowArt('review-stage-art'));
    } else if (config.mode === 'background') {
      const layerMode = config.id === 'cover' ? 'cover' : config.id === 'fade' ? 'fade' : config.id === 'pattern' ? 'pattern' : config.id === 'silhouette' ? 'silhouette' : 'watermark';
      surface.append(layer(config,layerMode), body);
    } else {
      if (config.id === 'multi') {
        const alternate = artSelect.value === '../../../docs/assets/librarian.webp' ? '../../../docs/assets/cafe-character.webp' : '../../../docs/assets/librarian.webp';
        surface.append(layer({ ...config, anchor: 'center', size: 220, opacity: 14, x: 0, y: 0, overflow: 'clip', scrim: 0, rotation: 0, visible: 100 }, 'watermark','behind', alternate));
      }
      surface.dataset.safe = String(config.safe); surface.dataset.safeEdge = safeEdge(config.anchor);
      surface.append(body, layer(config, 'overlay', 'front'));
    }
  }
  preview.append(object);
  container.replaceChildren(preview);
}

function permittedAnchors(config) {
  if (config.mode === 'flow' && ['inline','side'].includes(config.layout)) return anchors.filter(a=>a[0]==='left-center'||a[0]==='right-center');
  if (config.mode === 'flow' && config.layout==='stack') return anchors.filter(a=>a[0]==='top-center'||a[0]==='bottom-center');
  if (config.mode === 'stage') return anchors.filter(a=>['left-center','right-center','top-center','bottom-center'].includes(a[0]));
  return anchors;
}

function updateControls() {
  $('review-mode').value = selected.id;
  $('review-anchor').replaceChildren(...permittedAnchors(selected).map(([value,label])=>new Option(label,value)));
  $('review-anchor').value = selected.anchor;
  const permitted = new Set(['opacity']);
  if (!['cover'].includes(selected.id)) permitted.add('size');
  if (!['slot','anchor'].includes(selected.mode)) permitted.add('anchor');
  if (selected.mode==='overlay'||selected.mode==='background'||selected.mode==='stage') ['x','y','rotation'].forEach(x=>permitted.add(x));
  if (selected.mode==='overlay') ['visible','overflow','safe'].forEach(x=>permitted.add(x));
  if (selected.mode==='background' && selected.id!=='pattern') permitted.add('scrim');
  if (['cover','banner'].includes(selected.id)) permitted.add('fit');
  if (['pattern','silhouette'].includes(selected.id)) { permitted.delete('x'); permitted.delete('y'); permitted.delete('rotation'); permitted.delete('scrim'); }
  if (selected.id==='cover') permitted.delete('size');
  for (const field of fields) {
    const control = $('review-'+field);
    if (field==='safe') control.checked=selected[field];
    else control.value=selected[field];
    document.querySelector(`[data-control="${field}"]`).hidden=!permitted.has(field);
    if (rangeFields.includes(field)) $(field+'-output').value=selected[field]+(['opacity','visible','scrim'].includes(field)?'%':field==='rotation'?'°':'px');
  }
}

function proposal(config) {
  const presentation = { mode: config.mode };
  if (config.mode==='flow') presentation.layout=config.layout;
  if (!['slot','anchor'].includes(config.mode)) presentation.anchor=config.anchor;
  if (config.id!=='cover') presentation.size=config.size;
  if (config.opacity!==100) presentation.opacity=config.opacity/100;
  if (config.x||config.y) presentation.offset={x:config.x,y:config.y};
  if (config.rotation) presentation.rotation=config.rotation;
  if (config.mode==='overlay') { presentation.overflow=config.overflow; presentation.reserveSpace=config.safe; if(config.visible!==100) presentation.visibleRatio=config.visible/100; }
  if (config.id==='cover'||config.id==='banner') presentation.fit=config.fit;
  if (config.mode==='background') {
    if (config.id==='fade') presentation.mask='fade';
    if (config.id==='silhouette') presentation.mask='silhouette';
    if (config.id==='pattern') presentation.repeat='repeat';
    if (config.scrim) presentation.scrim=config.scrim/100;
  }
  if (config.mode==='slot') presentation.target=config.id==='portrait-button'?'icon':'indicator';
  if (config.mode==='anchor') presentation.target='progress-value';
  const art={src:artSelect.value==='custom'?'../../../docs/assets/your-character.png':artSource(),presentation};
  return config.id==='multi' ? [{src:artSelect.value==='../../../docs/assets/librarian.webp'?'../../../docs/assets/cafe-character.webp':'../../../docs/assets/librarian.webp',presentation:{mode:'background',opacity:.14}},art] : art;
}

function renderInspector() {
  renderPreview(inspector,selected,'inspector');
  $('config-code').textContent='illustSlot={'+JSON.stringify(proposal(selected),null,2)+'}';
}
function selectPreset(id, scroll = false) {
  selected=preset(id);
  updateControls();renderInspector();
  if(scroll) $('inspector').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}

function renderGallery() {
  gallery.replaceChildren();
  for (const group of groups) {
    const section=element('section','review-group');
    section.id=group.id;
    section.append(element('h3','',group.title));
    const grid=element('div','review-grid');
    for(const mode of group.modes){
      const tile=element('article','review-tile'), header=element('div','review-tile-header'), info=element('div'), adjust=element('button','review-secondary','調整');
      info.append(element('h4','',mode.title),element('p','',mode.detail));
      adjust.type='button'; adjust.setAttribute('aria-label','調整'+mode.title); adjust.addEventListener('click',()=>selectPreset(mode.id,true));
      header.append(info,adjust);
      const host=element('div'); host.dataset.reviewMode=mode.id;
      renderPreview(host,preset(mode.id),mode.id);
      tile.append(header,host);grid.append(tile);
    }
    section.append(grid);gallery.append(section);
  }
}

for(const mode of modes) $('review-mode').append(new Option(mode.title,mode.id));
$('review-mode').addEventListener('change',e=>selectPreset(e.target.value));
$('reset-inspector').addEventListener('click',()=>selectPreset(selected.id));
for(const field of fields) $('review-'+field).addEventListener('input',e=>{
  selected[field]=field==='safe'?e.target.checked:rangeFields.includes(field)?Number(e.target.value):e.target.value;
  if(rangeFields.includes(field)) $(field+'-output').value=selected[field]+(['opacity','visible','scrim'].includes(field)?'%':field==='rotation'?'°':'px');
  renderInspector();
});
for(const select of [themeSelect,artSelect,componentSelect,widthSelect]) select.addEventListener('change',()=>{
  setThemePreference(); renderGallery(); renderInspector();
});
$('review-file').addEventListener('change',e=>{
  const file=e.target.files?.[0];if(!file)return;
  if(customUrl)URL.revokeObjectURL(customUrl);
  customUrl=URL.createObjectURL(file);
  artSelect.querySelector('option[value=custom]').disabled=false;artSelect.value='custom';renderGallery();renderInspector();
});
$('copy-config').addEventListener('click',async()=>{
  const text=$('config-code').textContent;
  try{await navigator.clipboard.writeText(text);}catch{const area=element('textarea');area.value=text;document.body.append(area);area.select();document.execCommand('copy');area.remove();}
  $('copy-config').textContent='已複製';setTimeout(()=>$('copy-config').textContent='複製',1200);
});
setThemePreference();renderGallery();updateControls();renderInspector();
