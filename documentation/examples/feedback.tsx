import { useState } from 'react';
import { Badge, Alert, Loading, EmptyState, Toast, Button, Progress, Skeleton, Card, Stack, ThemeProvider, useMoeTheme, type Theme, type ToastPosition, type LoadingLayout, type EmptyStateVariant, type FeedbackVariant } from 'moe-ui';

export function BadgeTones() {
  return <div className="demo-row">
    <Badge>未開始</Badge><Badge tone="info">遊玩中</Badge><Badge tone="success">已完成</Badge>
    <Badge tone="warning">即將發售</Badge><Badge tone="danger">已下架</Badge>
  </div>;
}

export function BadgeSizes() {
  return <div className="demo-row">
    <Badge size="sm">R18</Badge><Badge size="md" icon="★">收藏</Badge><Badge size="lg" tone="success" icon="✓">全通關</Badge>
  </div>;
}

export function BadgeDecoration() {
  return <Badge tone="info" icon="✧" decoration={<span style={{ position: 'absolute', right: -5, top: -8 }}>✦</span>}>限定版</Badge>;
}

export function AlertTones() {
  return <div className="demo-stack">
    <Alert tone="info" title="更新通知">作品資料已同步。</Alert>
    <Alert tone="success" title="收藏成功">已加入你的作品清單。</Alert>
    <Alert tone="warning" title="即將發售">請留意發售日期。</Alert>
    <Alert tone="danger" title="讀取失敗">請確認網路連線。</Alert>
  </div>;
}

export function AlertActions() {
  const [visible, setVisible] = useState(true);
  return visible ? <Alert tone="warning" title="尚未同步" actions={<Button size="sm" onClick={() => setVisible(false)}>知道了</Button>}>
    有 3 筆收藏尚未上傳。
  </Alert> : <Button onClick={() => setVisible(true)}>顯示通知</Button>;
}

export function AlertCharacterArt() {
  return <Alert title="觀星館的邀請" characterArt={{ src: './assets/curator.webp' }}>
    星光書信已加入本週推薦。
  </Alert>;
}

export function LoadingSizes() {
  return <div className="demo-row">
    <Loading size="sm" label="讀取中" /><Loading size="md" label="同步中" /><Loading size="lg" label="載入作品" />
  </div>;
}

export function LoadingIndicator() {
  return <Loading indicator={<span aria-hidden="true">✦</span>} label="正在尋找星光…" />;
}

export function LoadingCharacterArt() {
  return <Loading size="lg" characterArt={{ src: './assets/cafe-character.webp' }} label="稍等一下，咖啡快好了。" />;
}

export function EmptyStateBasic() {
  return <EmptyState title="尚無收藏" description="把喜歡的作品加入清單吧。" actions={<Button variant="primary">探索作品</Button>} />;
}

export function EmptyStateIcon() {
  return <EmptyState characterArt={null} icon="⌕" title="找不到作品" description="試試其他搜尋關鍵字。" />;
}

export function EmptyStateCharacterArt() {
  return <EmptyState characterArt={{ src: './assets/curator.webp' }} title="今晚還沒有觀測紀錄" description="新增第一份星空觀測紀錄。" />;
}

export function ToastBasic() {
  const [open, setOpen] = useState(false);
  return <Toast.Provider duration={3500}>
    <Button variant="primary" onClick={() => setOpen(true)}>儲存作品</Button>
    <Toast.Root open={open} onOpenChange={setOpen} tone="success">
      <Toast.Title>儲存成功</Toast.Title><Toast.Description>已更新作品清單。</Toast.Description>
      <Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions>
    </Toast.Root><Toast.Viewport />
  </Toast.Provider>;
}

export function ToastAction() {
  const [open, setOpen] = useState(false);
  const [removed, setRemoved] = useState(false);
  return <Toast.Provider duration={6000}>
    <Button variant="destructive" onClick={() => { setRemoved(true); setOpen(true); }}>{removed ? '已移除' : '移除收藏'}</Button>
    <Toast.Root open={open} onOpenChange={setOpen} tone="warning">
      <Toast.Title>收藏已移除</Toast.Title>
      <Toast.Actions><Toast.Action altText="復原移除收藏" asChild><Button size="sm" onClick={() => setRemoved(false)}>復原</Button></Toast.Action></Toast.Actions>
    </Toast.Root><Toast.Viewport />
  </Toast.Provider>;
}

export function ToastCharacterArt() {
  const [open, setOpen] = useState(false);
  return <Toast.Provider duration={5000}>
    <Button onClick={() => setOpen(true)}>顯示角色通知</Button>
    <Toast.Root open={open} onOpenChange={setOpen} characterArt={{ src: './assets/curator.webp' }}>
      <Toast.Title>觀星館訊息</Toast.Title><Toast.Description>有新的作品推薦！</Toast.Description>
      <Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions>
    </Toast.Root><Toast.Viewport />
  </Toast.Provider>;
}

export function ProgressValues() {
  const [value, setValue] = useState(42);
  return <div className="demo-stack">
    <Progress value={value} max={100} label="作品同步" showValue tone="success" />
    <Progress value={value * 2} max={200} label="文件處理" showValue getValueLabel={(current, max) => `${current} / ${max}`} />
    <div className="demo-row">
      <Button size="sm" onClick={() => setValue(Math.max(0, value - 10))}>減少</Button>
      <Button size="sm" onClick={() => setValue(Math.min(100, value + 10))}>增加</Button>
      <Button size="sm" onClick={() => setValue(100)}>完成</Button>
    </div>
  </div>;
}

export function ProgressModes() {
  return <div className="demo-stack">
    <Progress label="等待回應" value={null} />
    <div className="demo-row">
      <Progress variant="circular" size="sm" value={25} showValue label="小" />
      <Progress variant="circular" value={65} showValue label="同步" tone="success" />
      <Progress variant="circular" size="lg" value={null} label="等待中" />
    </div>
  </div>;
}

export function ProgressCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const [value, setValue] = useState(30);
  const custom: Theme = { ...theme, components: { ...theme.components, progress: { size: 'lg', showValue: true, characterArt: { src: './assets/cafe-character.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
        <Button size="sm" onClick={() => setValue(v => Math.min(100, v + 10))}>更新進度</Button>
      </div>
      <Progress value={value} label="整理收藏" characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined} />
    </div>
  </ThemeProvider>;
}

export function SkeletonShapes() {
  return <div className="demo-stack">
    <Skeleton width="80%" />
    <div className="demo-row">
      <Skeleton variant="circular" width={48} />
      <Skeleton variant="rounded" width={112} height={64} />
      <Skeleton variant="rectangular" width={112} height={64} animation="wave" />
    </div>
    <Skeleton variant="rounded" width="100%" aspectRatio="16 / 5" animation="none" />
  </div>;
}

export function SkeletonContent() {
  const [loading, setLoading] = useState(true);
  return <div className="demo-stack">
    <Button size="sm" onClick={() => setLoading(!loading)}>{loading ? '顯示作品' : '模擬載入'}</Button>
    <Card aria-busy={loading} padding="none">
      <Card.Cover aspectRatio="16 / 9">
        {loading ? <Skeleton variant="rectangular" animation="wave" width="100%" height="100%" /> : <img src="./assets/cafe-cover.webp" alt="午後咖啡館封面" />}
      </Card.Cover>
      <Card.Body>
        {loading ? <Stack gap="sm"><Skeleton width="70%" /><Skeleton width="45%" /></Stack> : <><strong>午後咖啡館</strong><p>日常戀愛 ADV</p></>}
      </Card.Body>
    </Card>
    <p role="status">{loading ? '作品載入中' : '作品載入完成'}</p>
  </div>;
}

export function SkeletonCharacterArt() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'default' | 'replace' | 'none'>('default');
  const custom: Theme = { ...theme, components: { ...theme.components, skeleton: { variant: 'rounded', animation: 'wave', characterArt: { src: './assets/curator.webp' } } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <div className="demo-row">
        <Button size="sm" onClick={() => setMode('default')}>主題預設</Button>
        <Button size="sm" onClick={() => setMode('replace')}>替換角色</Button>
        <Button size="sm" onClick={() => setMode('none')}>清空角色</Button>
      </div>
      <Skeleton height={112} characterArt={mode === 'none' ? null : mode === 'replace' ? { src: './assets/librarian.webp' } : undefined} />
    </div>
  </ThemeProvider>;
}

export function AlertAppearance() {
  const [variant, setVariant] = useState<FeedbackVariant>('soft');
  return <div className="demo-stack">
    <div className="demo-row">
      {(['soft', 'outlined', 'filled'] as const).map(item => <Button key={item} size="sm" aria-pressed={variant === item} onClick={() => setVariant(item)}>{item}</Button>)}
    </div>
    <Alert tone="info" variant={variant} size="sm" title="資料更新">新版本可使用。</Alert>
    <Alert tone="warning" variant={variant} title="尚未同步">請確認資料。</Alert>
    <Alert tone="danger" variant={variant} size="lg" title="讀取失敗" actions={<Button size="sm">重試</Button>}>無法取得作品清單。</Alert>
  </div>;
}

export function AlertThemeDefaults() {
  const { theme } = useMoeTheme();
  const custom: Theme = { ...theme, components: { ...theme.components, alert: { tone: 'success', size: 'sm', variant: 'outlined' } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <Alert title="主題預設">資料已更新。</Alert>
      <Alert size="lg" variant="filled" tone="info" title="實例覆寫">有新的作品推薦。</Alert>
    </div>
  </ThemeProvider>;
}

export function LoadingVariants() {
  const [layout, setLayout] = useState<LoadingLayout>('inline');
  return <div className="demo-stack">
    <Button size="sm" onClick={() => setLayout(layout === 'inline' ? 'stacked' : 'inline')}>切換排列</Button>
    <Loading layout={layout} variant="spinner" indicator={null} characterArt={null} label="讀取中" />
    <Loading layout={layout} variant="dots" indicator={null} characterArt={null} label="同步中" />
    <Loading layout={layout} variant="bar" indicator={null} characterArt={null} label="等待伺服器回應" />
  </div>;
}

export function LoadingThemeDefaults() {
  const { theme } = useMoeTheme();
  const custom: Theme = { ...theme, components: { ...theme.components, loading: { layout: 'inline', variant: 'dots', size: 'sm', padding: 'none', indicator: null, characterArt: null } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <Loading label="主題預設載入" />
      <Loading layout="stacked" variant="bar" size="lg" padding="md" label="實例覆寫" />
    </div>
  </ThemeProvider>;
}

export function EmptyStateLayouts() {
  const [inline, setInline] = useState(false);
  const [variant, setVariant] = useState<EmptyStateVariant>('outlined');
  return <div className="demo-stack">
    <div className="demo-row">
      <Button size="sm" onClick={() => setInline(!inline)}>切換排列</Button>
      {(['outlined', 'surface', 'plain'] as const).map(item => <Button key={item} size="sm" aria-pressed={variant === item} onClick={() => setVariant(item)}>{item}</Button>)}
    </div>
    <EmptyState layout={inline ? 'inline' : 'stacked'} variant={variant} title="沒有符合的作品"
      description="試試其他搜尋條件。" characterArt={{ src: './assets/curator.webp' }}
      actions={<Button size="sm" variant="primary">清除篩選</Button>}>
      <small>也可以從收藏紀錄開始瀏覽。</small>
    </EmptyState>
  </div>;
}

export function EmptyStateThemeDefaults() {
  const { theme } = useMoeTheme();
  const custom: Theme = { ...theme, components: { ...theme.components, emptyState: { layout: 'inline', size: 'sm', variant: 'plain', characterArt: null, icon: '⌕' } } };
  return <ThemeProvider theme={custom}>
    <div className="demo-stack">
      <EmptyState title="主題預設" description="找不到作品。" />
      <EmptyState size="lg" layout="stacked" variant="surface" title="實例覆寫" description="開始建立收藏清單。" />
    </div>
  </ThemeProvider>;
}

export function ToastPositions() {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<ToastPosition>('bottom-end');
  return <Toast.Provider duration={10000}>
    <div className="demo-stack">
      <div className="demo-row">
        {(['top-start', 'top-center', 'top-end', 'bottom-start', 'bottom-center', 'bottom-end'] as const)
          .map(item => <Button key={item} aria-pressed={position === item} size="sm" onClick={() => setPosition(item)}>{item}</Button>)}
      </div>
      <Button onClick={() => setOpen(true)}>顯示位置通知</Button>
    </div>
    <Toast.Root open={open} onOpenChange={setOpen} tone="info" size="sm">
      <Toast.Title>目前位置 {position}</Toast.Title><Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions>
    </Toast.Root>
    <Toast.Viewport position={position} width={300} offset={12} />
  </Toast.Provider>;
}

export function ToastAppearance() {
  const { theme } = useMoeTheme();
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<FeedbackVariant>('filled');
  const custom: Theme = { ...theme, components: { ...theme.components, toast: { tone: 'success', size: 'sm', variant: 'filled' }, toastViewport: { position: 'top-end', width: '20rem' } } };
  return <ThemeProvider theme={custom}>
    <Toast.Provider duration={8000}>
      <div className="demo-row">
        {(['soft', 'outlined', 'filled'] as const).map(item => <Button key={item} aria-pressed={variant === item} size="sm" onClick={() => { setVariant(item); setOpen(true); }}>{item}</Button>)}
      </div>
      <Toast.Root open={open} onOpenChange={setOpen} variant={variant}>
        <Toast.Title>收藏已更新</Toast.Title><Toast.Description>目前外觀 {variant}</Toast.Description>
        <Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions>
      </Toast.Root>
      <Toast.Viewport />
    </Toast.Provider>
  </ThemeProvider>;
}
