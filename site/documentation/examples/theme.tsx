import { useState } from 'react';
import { Button, Card, Dialog, Select, ThemeProvider, useMoePart, type Theme } from '@faryne/moe-ui';
import { gothicLolita, sliceOfLife } from '@faryne/moe-ui/themes';

export function ThemeTokens() {
  const theme: Theme = { id: 'my-theme', label: 'Mint tea', tokens: {
    '--moe-bg': '#eaf7ef', '--moe-accent': '#276d50', '--moe-on-accent': '#fff',
    '--moe-control-radius': '2rem', '--moe-border': '#739c88',
  } };
  return <ThemeProvider theme={theme} style={{ padding: 20, borderRadius: 12 }}>
    <Button variant="primary">自訂主題按鈕</Button>
  </ThemeProvider>;
}

export function ThemeSlots() {
  const theme: Theme = { id: 'my-theme', label: 'Starlight', components: {
    dialog: { illustSlot: { src: './assets/curator.webp', presentation: { mode: 'flow', layout: 'side', anchor: 'left-center' } }, presentation: 'stage' },
    button: { decoration: <span style={{ position: 'absolute', top: -9, right: -5 }}>✦</span> },
  } };
  return <ThemeProvider theme={theme} style={{ padding: 20, borderRadius: 12 }}>
    <Dialog.Root>
      <Dialog.Trigger asChild><Button variant="primary">開啟角色 Dialog</Button></Dialog.Trigger>
      <Dialog.Content><Dialog.Title>觀星館</Dialog.Title><Dialog.Description>歡迎回來。</Dialog.Description>
        <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
      </Dialog.Content>
    </Dialog.Root>
  </ThemeProvider>;
}

export function ThemeNested() {
  function GameLabel({ children }: { children: string }) {
    return <span {...useMoePart('game-label')} style={{ color: 'var(--moe-accent)', fontWeight: 700 }}>{children}</span>;
  }
  return <div className="demo-stack">
    <ThemeProvider theme={sliceOfLife} style={{ padding: 20, borderRadius: 12 }}>
      <Card><Card.Body><GameLabel>午後咖啡館</GameLabel></Card.Body></Card>
    </ThemeProvider>
    <ThemeProvider theme={gothicLolita} style={{ padding: 20, borderRadius: 12 }}>
      <Card><Card.Body><GameLabel>午後咖啡館</GameLabel></Card.Body></Card>
    </ThemeProvider>
  </div>;
}

export function QuickStartExample() {
  const [saved, setSaved] = useState(false);
  return <Card>
    <Card.Body><strong>午後咖啡館</strong><p>使用目前 Theme 的作品卡片。</p></Card.Body>
    <Card.Actions><Button variant="primary" onClick={() => setSaved(!saved)} aria-pressed={saved}>{saved ? '已收藏' : '收藏作品'}</Button></Card.Actions>
  </Card>;
}

export function ThemeEmbedded() {
  const [embedded, setEmbedded] = useState(true);
  const theme: Theme = { id: 'embedded-sample', label: '嵌入式主題', tokens: {
    '--moe-bg': '#f8e8f1', '--moe-accent': '#704060', '--moe-on-accent': '#fff',
    '--moe-portal-z-index': 100, '--moe-control-height-sm': '30px',
  } };
  return <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: 16, background: '#eef4fa', color: '#25415a', fontFamily: 'system-ui', borderRadius: 8 }}>
    <span>既有網站的文字</span>
    <ThemeProvider theme={theme} mode={embedded ? 'embedded' : 'surface'}>
      <Button size="sm" onClick={() => setEmbedded(value => !value)} aria-pressed={embedded}>{embedded ? '嵌入模式' : '一般模式'}</Button>
      <Dialog.Root>
        <Dialog.Trigger asChild><Button size="sm" variant="primary">開啟浮層</Button></Dialog.Trigger>
        <Dialog.Content illustSlot={null}>
          <Dialog.Title>浮層仍由 Theme 管理</Dialog.Title><Dialog.Description>嵌入模式保留原網站排版，Dialog 與 Select 使用同一個 provider。</Dialog.Description>
          <Select aria-label="作品分類" options={[{ value: 'all', label: '全部' }, { value: 'favorites', label: '收藏' }]} defaultValue="all" />
          <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
        </Dialog.Content>
      </Dialog.Root>
    </ThemeProvider>
    <span>另一個原生元素</span>
  </div>;
}
