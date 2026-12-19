import { useState } from 'react';
import { BottomNavigation, Breadcrumbs, Button, DropdownMenu, Field, IconButton, Input, Link, Popover, ThemeProvider, Tooltip, useMoeTheme, type Theme } from 'moe-ui';

export function DropdownMenuActions() {
  const [action, setAction] = useState('尚未操作');
  return <div className="demo-stack">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild><Button>作品操作 ▾</Button></DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>作品管理</DropdownMenu.Label>
        <DropdownMenu.Item onSelect={() => setAction('已收藏')}>收藏</DropdownMenu.Item>
        <DropdownMenu.Item onSelect={() => setAction('已編輯')}>編輯</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item asChild><a href="#DropdownMenuActions" onClick={() => setAction('已開啟連結')}>查看詳情 ↗</a></DropdownMenu.Item>
        <DropdownMenu.Item disabled>尚未解鎖</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <p role="status">{action}</p>
  </div>;
}

export function DropdownMenuOptions() {
  const [checked, setChecked] = useState(false);
  const [sort, setSort] = useState('date');
  const [view, setView] = useState('grid');
  return <div className="demo-stack">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild><Button>顯示設定 ▾</Button></DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.CheckboxItem checked={checked} onCheckedChange={setChecked}>只顯示收藏</DropdownMenu.CheckboxItem>
        <DropdownMenu.Separator />
        <DropdownMenu.Label>排序</DropdownMenu.Label>
        <DropdownMenu.RadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenu.RadioItem value="date">日期</DropdownMenu.RadioItem>
          <DropdownMenu.RadioItem value="name">名稱</DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
        <DropdownMenu.Sub>
          <DropdownMenu.SubTrigger>檢視方式</DropdownMenu.SubTrigger>
          <DropdownMenu.SubContent characterArt={null}>
            <DropdownMenu.RadioGroup value={view} onValueChange={setView}>
              <DropdownMenu.RadioItem value="grid">網格</DropdownMenu.RadioItem>
              <DropdownMenu.RadioItem value="list">清單</DropdownMenu.RadioItem>
            </DropdownMenu.RadioGroup>
          </DropdownMenu.SubContent>
        </DropdownMenu.Sub>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <p role="status">{checked ? '只顯示收藏' : '全部作品'} / {sort} / {view}</p>
  </div>;
}

export function DropdownMenuCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, dropdownMenu: { characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild><Button>開啟選單</Button></DropdownMenu.Trigger>
        <DropdownMenu.Content characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>
          <DropdownMenu.Item>作品清單</DropdownMenu.Item><DropdownMenu.Item>收藏紀錄</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </div>
  </ThemeProvider>;
}

export function PopoverForm() {
  const [value, setValue] = useState('午後咖啡館');
  const [draft, setDraft] = useState(value);
  const [open, setOpen] = useState(false);
  return <div className="demo-stack">
    <Popover.Root open={open} onOpenChange={next => { setOpen(next); if (next) setDraft(value); }}>
      <Popover.Trigger asChild><Button>修改簡稱</Button></Popover.Trigger>
      <Popover.Content aria-label="修改作品簡稱">
        <div className="demo-stack">
          <Field label="作品簡稱"><Input value={draft} onChange={event => setDraft(event.target.value)} /></Field>
          <div className="demo-row">
            <Popover.Close asChild><Button size="sm">取消</Button></Popover.Close>
            <Button size="sm" variant="primary" onClick={() => { setValue(draft); setOpen(false); }}>儲存</Button>
          </div>
        </div>
      </Popover.Content>
    </Popover.Root>
    <p role="status">{value}</p>
  </div>;
}

export function PopoverPlacement() {
  return <div className="demo-row">
    <Popover.Root>
      <Popover.Trigger asChild><Button>上方說明</Button></Popover.Trigger>
      <Popover.Content side="top" aria-label="上方說明">浮層會依可用空間調整。<Popover.Close asChild><Button size="sm">關閉</Button></Popover.Close></Popover.Content>
    </Popover.Root>
    <Popover.Root modal>
      <Popover.Trigger asChild><Button>Modal 浮層</Button></Popover.Trigger>
      <Popover.Content side="bottom" showArrow={false} aria-label="Modal 浮層">
        <div className="demo-stack"><span>在浮層內操作後關閉。</span><Popover.Close asChild><Button>完成</Button></Popover.Close></div>
      </Popover.Content>
    </Popover.Root>
  </div>;
}

export function PopoverCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, popover: { characterArt: { src: './assets/curator.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Popover.Root>
        <Popover.Trigger asChild><Button>開啟提示面板</Button></Popover.Trigger>
        <Popover.Content aria-label="作品提示" characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>
          <div className="demo-stack"><strong>作品清單</strong><span>可以從收藏的作品開始瀏覽。</span><Popover.Close asChild><Button size="sm">知道了</Button></Popover.Close></div>
        </Popover.Content>
      </Popover.Root>
    </div>
  </ThemeProvider>;
}

export function TooltipBasic() {
  return <div className="demo-row">
    <Tooltip content="將作品加入收藏" delayDuration={200}><IconButton icon="♡" aria-label="收藏作品" /></Tooltip>
    <Tooltip content="查看作品資料" side="bottom"><Button>作品資訊</Button></Tooltip>
  </div>;
}

export function TooltipCompound() {
  return <Tooltip.Provider delayDuration={250} skipDelayDuration={300}>
    <div className="demo-row">
      <Tooltip.Root>
        <Tooltip.Trigger asChild><Button>第一個提示</Button></Tooltip.Trigger>
        <Tooltip.Content side="top">共用延遲 Provider</Tooltip.Content>
      </Tooltip.Root>
      <Tooltip.Root>
        <Tooltip.Trigger asChild><Button>第二個提示</Button></Tooltip.Trigger>
        <Tooltip.Content side="bottom" showArrow={false}>可設定位置與箭頭</Tooltip.Content>
      </Tooltip.Root>
    </div>
  </Tooltip.Provider>;
}

export function TooltipCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, tooltip: { characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Tooltip content="滑鼠移入或鍵盤聚焦可顯示提示" delayDuration={150}
        characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>
        <Button>顯示角色提示</Button>
      </Tooltip>
    </div>
  </ThemeProvider>;
}

export function BreadcrumbsBasic() {
  return <Breadcrumbs aria-label="作品導覽">
    <Link href="#BreadcrumbsBasic">首頁</Link><Link href="#BreadcrumbsBasic">作品</Link><span aria-current="page">午後咖啡館</span>
  </Breadcrumbs>;
}

export function BreadcrumbsSeparator() {
  const [custom, setCustom] = useState(true);
  return <div className="demo-stack">
    <Button size="sm" onClick={() => setCustom(!custom)}>切換分隔符號</Button>
    <Breadcrumbs separator={custom ? '›' : '/'}>
      <Link href="#BreadcrumbsSeparator">首頁</Link><Link href="#BreadcrumbsSeparator">作品介紹</Link><span aria-current="page">很長的中日英文作品名稱 Long title — サンプルゲーム</span>
    </Breadcrumbs>
  </div>;
}

export function BreadcrumbsCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, breadcrumbs: { separator: '›', characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Breadcrumbs characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>
        <Link href="#BreadcrumbsCharacterArt">首頁</Link><span aria-current="page">收藏紀錄</span>
      </Breadcrumbs>
    </div>
  </ThemeProvider>;
}

export function BottomNavigationControlled() {
  const [value, setValue] = useState('works');
  return <div className="demo-stack">
    <BottomNavigation value={value} onValueChange={setValue} aria-label="作品導覽">
      <BottomNavigation.Item value="works" icon="▦">作品</BottomNavigation.Item>
      <BottomNavigation.Item value="brands" icon="⌂">品牌</BottomNavigation.Item>
      <BottomNavigation.Item value="favorites" icon="♡">收藏</BottomNavigation.Item>
    </BottomNavigation>
    <p role="status">目前：{value}</p>
  </div>;
}

export function BottomNavigationLinks() {
  const [value, setValue] = useState('works');
  const [action, setAction] = useState(0);
  return <div className="demo-stack">
    <BottomNavigation value={value} showLabels={false} onValueChange={setValue} aria-label="連結導覽">
      <BottomNavigation.Item as="a" href="#BottomNavigationLinks" value="works" icon="▦">作品</BottomNavigation.Item>
      <BottomNavigation.Item as="a" href="#BottomNavigationLinks" value="brands" icon="⌂">品牌</BottomNavigation.Item>
      <BottomNavigation.Item disabled icon="♡">未開放</BottomNavigation.Item>
      <BottomNavigation.Item icon="＋" onClick={() => setAction(action + 1)}>新增</BottomNavigation.Item>
    </BottomNavigation>
    <p role="status">{value} / 新增 {action} 次</p>
  </div>;
}

export function BottomNavigationCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, bottomNavigation: { characterArt: { src: './assets/curator.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <BottomNavigation defaultValue="works" characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined}>
        <BottomNavigation.Item value="works" icon="▦">作品</BottomNavigation.Item>
        <BottomNavigation.Item value="favorites" icon="♡" characterArt={{ src: './assets/cafe-character.webp' }}>收藏</BottomNavigation.Item>
      </BottomNavigation>
    </div>
  </ThemeProvider>;
}
