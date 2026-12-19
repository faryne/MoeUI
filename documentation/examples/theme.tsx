import { useState } from 'react';
import { Button, Card, Dialog, ThemeProvider, useMoePart, type Theme } from 'moe-ui';
import { gothicLolita, sliceOfLife } from 'moe-ui/themes';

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
    dialog: { characterArt: { src: './assets/curator.webp', side: 'left' }, presentation: 'stage' },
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
