import type { Theme } from '@faryne/moe-ui';

const themeKey = 'moe-ui.site-theme';

export function readSiteTheme(themes: Theme[]) {
  const ids = [new URLSearchParams(location.search).get('theme')];
  try { ids.push(localStorage.getItem(themeKey), localStorage.getItem('moe-docs-theme')); } catch { /* 靜態檔案或瀏覽器可能限制儲存空間。 */ }
  for (const id of ids) {
    const theme = themes.find(option => option.id === id);
    if (theme) return theme;
  }
  return themes[0];
}

export function rememberSiteTheme(id: string) {
  try { localStorage.setItem(themeKey, id); } catch { /* 靜態檔案仍可透過 URL 傳遞主題。 */ }
  try {
    const url = new URL(location.href);
    url.searchParams.set('theme', id);
    history.replaceState(history.state, '', url);
  } catch { /* file:// 可能限制 history API。 */ }
}

export function withSiteTheme(href: string, id: string) {
  const url = new URL(href, location.href);
  url.searchParams.set('theme', id);
  return url.href;
}
