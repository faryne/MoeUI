import { useState } from 'react';
import { Badge, Button, Card, Checkbox, Dialog, EmptyState, Field, Grid, Input, List, ListItem, Select, Stack, Switch, Tabs, ThemeProvider, Toast, type IllustSlot, type Theme } from '@faryne/moe-ui';
import { gothicLolita, sliceOfLife } from '@faryne/moe-ui/themes';
import { starlightTheme } from './theme.js';
import { WorkLabel } from './WorkLabel.js';

export function TemplatePreview({ theme = starlightTheme }: { theme?: Theme } = {}) {
  const [saved, setSaved] = useState(false);
  return <ThemeProvider theme={theme} style={{ padding: 20, borderRadius: 12 }}>
    <Stack gap="md">
      <WorkLabel>星見手帳</WorkLabel>
      <Tabs.Root defaultValue="works">
        <Tabs.List aria-label="作品分類"><Tabs.Trigger value="works" label="收藏" count={2} /><Tabs.Trigger value="later" label="待遊玩" count={0} /></Tabs.List>
        <Tabs.Content value="works">
          <Grid columns={{ base: 1, md: 2 }} gap="md" style={{ marginBlockStart: 16 }}>
            <Card><Card.Header><WorkLabel>午後咖啡館</WorkLabel></Card.Header><Card.Body>
              <Stack gap="sm">
                <Field label="遊玩狀態"><Select defaultValue="playing" options={[{ value: 'playing', label: '遊玩中' }, { value: 'done', label: '已完成' }]} /></Field>
                <Field label="最愛" layout="inline"><Checkbox defaultChecked /></Field>
                <Field label="自動同步" layout="inline"><Switch defaultChecked /></Field>
              </Stack>
            </Card.Body><Card.Actions><Button variant="primary" aria-pressed={saved} onClick={() => setSaved(!saved)}>{saved ? '已收藏' : '收藏作品'}</Button></Card.Actions></Card>
            <Card><Card.Header><WorkLabel>觀星館推薦</WorkLabel></Card.Header><Card.Body>
              <List aria-label="範本作品清單"><ListItem trailing={<Badge tone="success">推薦</Badge>}>星光書信</ListItem><ListItem>雨天車站</ListItem></List>
            </Card.Body></Card>
          </Grid>
        </Tabs.Content>
        <Tabs.Content value="later"><EmptyState title="尚未加入待玩作品" description="從作品清單開始收藏。" /></Tabs.Content>
      </Tabs.Root>
      <Dialog.Root><Dialog.Trigger asChild><Button>開啟範本 Dialog</Button></Dialog.Trigger>
        <Dialog.Content><Dialog.Title>觀星館的新作品</Dialog.Title><Dialog.Description>插圖與位置可由範本 Theme 提供。</Dialog.Description>
          <Field label="作品名稱"><Input defaultValue="星光書信" /></Field>
          <Dialog.Actions><Dialog.Close asChild><Button variant="primary">確定</Button></Dialog.Close></Dialog.Actions>
        </Dialog.Content>
      </Dialog.Root>
    </Stack>
  </ThemeProvider>;
}

export function TemplateOverrides({ theme = starlightTheme, guestArt = null }: { theme?: Theme; guestArt?: IllustSlot | null } = {}) {
  const [mode, setMode] = useState<'theme' | 'instance' | 'none'>('theme');
  const illustSlot = mode === 'theme' ? undefined : mode === 'instance' ? guestArt : null;
  const decoration = mode === 'theme' ? undefined : mode === 'instance' ? <span className="starlight-button-star">☾</span> : null;
  return <ThemeProvider theme={theme} style={{ padding: 20, borderRadius: 12 }}>
    <Stack gap="md">
      <Stack direction="row" gap="xs" wrap role="group" aria-label="插槽設定">
        <Button size="sm" onClick={() => setMode('theme')} aria-pressed={mode === 'theme'}>Theme 預設</Button>
        <Button size="sm" onClick={() => setMode('instance')} aria-pressed={mode === 'instance'}>實例覆寫</Button>
        <Button size="sm" onClick={() => setMode('none')} aria-pressed={mode === 'none'}>清除插槽</Button>
      </Stack>
      <List illustSlot={illustSlot} aria-label="角色插槽範例"><ListItem>午後咖啡館</ListItem><ListItem>星光書信</ListItem></List>
      <Dialog.Root><Dialog.Trigger asChild><Button variant="primary" decoration={decoration}>檢視立繪與裝飾</Button></Dialog.Trigger>
        <Dialog.Content illustSlot={illustSlot}><Dialog.Title>實例設定</Dialog.Title><Dialog.Description>目前模式同時套用於清單、Dialog 及觸發按鈕。</Dialog.Description>
          <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
        </Dialog.Content>
      </Dialog.Root>
    </Stack>
  </ThemeProvider>;
}

export function TemplateScope({ theme = starlightTheme, innerThemes = [sliceOfLife, gothicLolita] }: { theme?: Theme; innerThemes?: [Theme, Theme] } = {}) {
  const [dark, setDark] = useState(false);
  const [toast, setToast] = useState(false);
  const [title, setTitle] = useState('午後咖啡館');
  const innerTheme = innerThemes[dark ? 1 : 0];
  return <ThemeProvider theme={theme} style={{ padding: 20, borderRadius: 12 }}>
    <Stack gap="md">
      <WorkLabel>外層 · Starlight</WorkLabel>
      <Button variant="primary" onClick={() => setDark(!dark)}>切換內層 Theme</Button>
      <ThemeProvider theme={innerTheme} style={{ padding: 16, borderRadius: 'var(--moe-card-radius)' }}>
        <Toast.Provider duration={5000}>
          <Stack gap="sm">
            <WorkLabel>內層 · {innerTheme.label}</WorkLabel>
            <Field label="作品名稱"><Input value={title} onChange={event => setTitle(event.target.value)} /></Field>
            <Field label="資料分類"><Select defaultValue="all" options={[{ value: 'all', label: '全部' }, { value: 'done', label: '已完成' }]} /></Field>
            <Stack direction="row" gap="sm" wrap>
              <Dialog.Root><Dialog.Trigger asChild><Button variant="primary">內層 Dialog</Button></Dialog.Trigger>
                <Dialog.Content><Dialog.Title>{title || '作品名稱'}</Dialog.Title><Dialog.Description>Portal 套用最近的內層 Theme。</Dialog.Description>
                  <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
                </Dialog.Content>
              </Dialog.Root>
              <Button onClick={() => setToast(true)}>內層 Toast</Button>
            </Stack>
          </Stack>
          <Toast.Root open={toast} onOpenChange={setToast} tone="success"><Toast.Title>內層通知</Toast.Title><Toast.Description>{innerTheme.label}</Toast.Description>
            <Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions>
          </Toast.Root><Toast.Viewport />
        </Toast.Provider>
      </ThemeProvider>
    </Stack>
  </ThemeProvider>;
}

export function ThemeTemplateDemo() {
  return <ThemeProvider theme={starlightTheme} style={{ minHeight: '100dvh', padding: 16 }}>
    <Stack gap="xl" style={{ maxWidth: 900, marginInline: 'auto' }}>
      <h1>Starlight Theme</h1>
      <section><h2>主題預覽</h2><TemplatePreview /></section>
      <section><h2>實例覆寫</h2><TemplateOverrides /></section>
      <section><h2>巢狀 Theme</h2><TemplateScope /></section>
    </Stack>
  </ThemeProvider>;
}
