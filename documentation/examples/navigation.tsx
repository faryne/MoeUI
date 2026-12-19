import { useState } from 'react';
import { Avatar, Button, Chip, Link, Pagination, ThemeProvider, useMoeTheme, type Theme } from 'moe-ui';

export function LinkStyles() {
  return <div className="demo-row">
    <Link href="#LinkStyles">作品介紹</Link>
    <Link href="#LinkStyles" underline="hover" trailing="↗">相關資訊</Link>
    <Link href="#LinkStyles" underline="none">無底線</Link>
    <Link href="#LinkStyles" disabled>未解鎖</Link>
  </div>;
}

export function LinkNavigation() {
  const [visits, setVisits] = useState(0);
  return <div className="demo-stack">
    <Link href="#LinkNavigation" leading="→" onClick={event => { event.preventDefault(); setVisits(visits + 1); }}>開啟作品</Link>
    <p role="status">瀏覽次數 {visits}</p>
  </div>;
}

export function LinkCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, link: { underline: 'hover', characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Link href="#LinkCharacterArt" characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>前往作品頁</Link>
    </div>
  </ThemeProvider>;
}

export function PaginationControlled() {
  const [page, setPage] = useState(1);
  return <div className="demo-stack">
    <Pagination count={25} page={page} onPageChange={setPage} showFirstLast
      getItemLabel={(type, target) => type === 'page' ? `第 ${target} 頁` : ({ first: '第一頁', previous: '上一頁', next: '下一頁', last: '最後一頁' })[type]} />
    <p role="status">目前第 {page} 頁</p>
  </div>;
}

export function PaginationVariants() {
  const [page, setPage] = useState(4);
  return <div className="demo-stack">
    <Pagination count={5} defaultPage={2} size="sm" aria-label="五頁清單" />
    <Pagination count={100} page={page} onPageChange={setPage} size="lg"
      boundaryCount={1} siblingCount={0} getPageHref={target => `?page=${target}#PaginationVariants`} aria-label="連結分頁" />
    <p role="status">連結分頁第 {page} 頁</p>
    <Pagination count={3} disabled aria-label="停用分頁" />
  </div>;
}

export function PaginationCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, pagination: { size: 'sm', characterArt: { src: './assets/curator.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Pagination count={8} defaultPage={2} characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined} />
    </div>
  </ThemeProvider>;
}

export function AvatarShapes() {
  return <div className="demo-row">
    <Avatar src="./assets/cafe-cover.webp" alt="咖啡館" size={42} />
    <Avatar src="./assets/bookshop-cover.webp" alt="書店" size={60} shape="rounded" />
    <Avatar src="./assets/station-cover.webp" alt="車站" size={72} shape="square" />
  </div>;
}

export function AvatarFallback() {
  const [broken, setBroken] = useState(false);
  return <div className="demo-stack">
    <div className="demo-row">
      <Avatar alt="光" size={52} />
      <Avatar alt="自訂替代圖示" fallback="✦" size={52} />
      <Avatar alt="作品封面" src={broken ? 'data:image/png;base64,invalid' : './assets/cafe-cover.webp'} fallback="作品" size={64} />
      <Button size="sm" onClick={() => setBroken(!broken)}>{broken ? '還原圖片' : '模擬圖片失效'}</Button>
    </div>
  </div>;
}

export function AvatarCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, avatar: { size: 76, characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <div className="demo-row"><Avatar src="./assets/bookshop-cover.webp" alt="書店" characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined} /> 書店</div>
    </div>
  </ThemeProvider>;
}

export function ChipVariants() {
  return <div className="demo-row">
    <Chip size="sm" tone="info" variant="filled">新作</Chip>
    <Chip tone="success" leading="✓">已完成</Chip>
    <Chip size="lg" tone="warning" variant="filled">待確認</Chip>
    <Chip selected>已選取</Chip>
    <Chip disabled onClick={() => {}}>未開放</Chip>
  </div>;
}

export function ChipActions() {
  const [selected, setSelected] = useState(true);
  const [visible, setVisible] = useState(true);
  const [clicks, setClicks] = useState(0);
  return <div className="demo-stack">
    <div className="demo-row">
      <Chip selected={selected} onClick={() => setSelected(!selected)}>收藏</Chip>
      {visible && <Chip onClick={() => setClicks(clicks + 1)} onRemove={() => setVisible(false)} removeLabel="移除標籤">戀愛</Chip>}
      <Button size="sm" onClick={() => { setVisible(true); setClicks(0); }}>還原標籤</Button>
    </div>
    <p role="status">標籤點擊 {clicks} 次，{visible ? '已顯示' : '已移除'}</p>
  </div>;
}

export function ChipCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const [selected, setSelected] = useState(false);
  const custom: Theme = { ...theme, components: { ...theme.components, chip: { size: 'sm', characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Chip selected={selected} onClick={() => setSelected(!selected)}
        characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>今日推薦</Chip>
    </div>
  </ThemeProvider>;
}
