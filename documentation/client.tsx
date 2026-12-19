import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Preview, themes } from './preview';
import { formatHtml } from './html';
import { readSiteTheme, rememberSiteTheme, withSiteTheme } from '../src/site/preferences';
import './site.css';

const select = document.querySelector<HTMLSelectElement>('#preview-theme');
let theme = readSiteTheme(themes);
const siteLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-site-link]')].map(link => ({ link, href: link.getAttribute('href')! }));
const roots = [...document.querySelectorAll<HTMLElement>('[data-preview]')].map(node => ({
  name: node.dataset.preview!, root: createRoot(node, { identifierPrefix: `${node.dataset.preview}-` }),
}));
function render() {
  for (const { name, root } of roots) root.render(<Preview name={name} theme={theme} />);
  if (select) select.value = theme.id;
  rememberSiteTheme(theme.id);
  for (const { link, href } of siteLinks) link.href = withSiteTheme(href, theme.id);
}
flushSync(render);

// 保留浮層展開時的實際 DOM，關閉 Dialog 或選單後仍可查看與複製。
for (const preview of document.querySelectorAll<HTMLElement>('[data-preview]')) {
  const frame = preview.closest('.example-frame');
  const current = frame?.querySelector('.html-details code');
  const label = frame?.querySelector('[data-html-label]');
  const expanded = frame?.querySelector<HTMLDetailsElement>('.expanded-html');
  const expandedCode = expanded?.querySelector('code');
  if (!current || !label || !expanded || !expandedCode) continue;
  const update = () => {
    const html = formatHtml(preview.innerHTML);
    current.textContent = html;
    label.textContent = `${theme.label} 的目前 DOM`;
    if (preview.querySelector('[data-moe-part="dialog"][data-state="open"], [data-moe-part="select-content"], [data-moe-part="toast"][data-state="open"], [data-moe-part="dropdown-menu"][data-state="open"], [data-moe-part="popover"][data-state="open"], [data-moe-part="tooltip"]')) {
      expandedCode.textContent = html;
      expanded.hidden = false;
    }
  };
  const observer = new MutationObserver(update);
  observer.observe(preview, { childList: true, subtree: true, attributes: true, characterData: true });
  update();
  select?.addEventListener('change', () => { expanded.hidden = true; expanded.open = false; });
}

select?.addEventListener('change', () => {
  theme = themes.find(item => item.id === select.value) ?? themes[0];
  render();
});

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    const code = button.closest('.code-box')?.querySelector('code')?.textContent ?? '';
    try { await navigator.clipboard.writeText(code); }
    catch {
      const input = document.createElement('textarea');
      input.value = code; document.body.append(input); input.select();
      const copied = document.execCommand('copy'); input.remove();
      if (!copied) { button.textContent = '請手動複製'; return; }
    }
    button.textContent = '已複製';
    setTimeout(() => { button.textContent = '複製'; }, 1500);
  });
}
