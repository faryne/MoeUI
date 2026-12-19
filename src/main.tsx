import './catalog/catalog.css';
import { lazy, StrictMode, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Loading, Select, ThemeProvider } from 'moe-ui';
import { siteThemes } from './site/themes';
import { readSiteTheme, rememberSiteTheme, withSiteTheme } from './site/preferences';

const Catalog = lazy(() => import('./catalog/Catalog').then(({ Catalog }) => ({ default: Catalog })));
const M2aExamples = lazy(() => import('../examples/components/M2aExamples').then(({ M2aExamples }) => ({ default: M2aExamples })));
const FormExamples = lazy(() => import('../examples/forms/FormExamples').then(({ FormExamples }) => ({ default: FormExamples })));
const FeedbackExamples = lazy(() => import('../examples/feedback/FeedbackExamples').then(({ FeedbackExamples }) => ({ default: FeedbackExamples })));

const views = [
  { view: 'catalog', label: '作品清單', href: './index.html' },
  { view: 'components', label: '元件範例', href: './index.html?view=components' },
  { view: 'forms', label: '表單元件', href: './index.html?view=forms' },
  { view: 'feedback', label: '回饋元件', href: './index.html?view=feedback' },
];

function App() {
  const [theme, setTheme] = useState(() => readSiteTheme(siteThemes));
  const view = new URLSearchParams(location.search).get('view') ?? 'catalog';
  useEffect(() => { rememberSiteTheme(theme.id); }, [theme.id]);

  function changeTheme(id: string) {
    const selected = siteThemes.find(option => option.id === id);
    if (selected) setTheme(selected);
  }

  return <ThemeProvider theme={theme} className="app-theme">
    <div className="appbar">
      <div className="appbar-inner">
        <a className="wordmark" href={withSiteTheme('./index.html', theme.id)}><span className="brand-mark" aria-hidden="true">✦</span>Moe UI</a>
        <div className="appbar-controls">
          <div className="appbar-theme-picker">
            <label htmlFor="app-theme-select">主題</label>
            <Select id="app-theme-select" size="sm" value={theme.id} onValueChange={changeTheme}
              options={siteThemes.map(option => ({ value: option.id, label: option.label }))} />
          </div>
          <nav className="appbar-nav" aria-label="網站導覽">
            {views.map(item => <a key={item.view} href={withSiteTheme(item.href, theme.id)} aria-current={view === item.view ? 'page' : undefined}>{item.label}</a>)}
            <a href={withSiteTheme('./docs/index.html', theme.id)}>元件文件</a>
            <a href={withSiteTheme('./docs/getting-started.html', theme.id)}>快速開始</a>
          </nav>
        </div>
      </div>
    </div>
    <Suspense fallback={<main className="catalog"><Loading label="載入中…" /></main>}>
      {view === 'components' ? <M2aExamples /> : view === 'forms' ? <FormExamples /> : view === 'feedback' ? <FeedbackExamples /> : <Catalog themes={siteThemes} onThemeChange={changeTheme} />}
    </Suspense>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
