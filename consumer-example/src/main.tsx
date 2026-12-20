import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Alert, Avatar, Badge, BottomNavigation, Breadcrumbs, Button, Card, Checkbox, Chip, Container, Dialog, DropdownMenu, EmptyState, Field, Grid, IconButton, Input, Link, List, ListItem, Loading, Pagination, Popover, Progress, Select, Skeleton, Stack, Switch, Tabs, Textarea, ThemeProvider, Toast, Tooltip, baseTheme, type Theme } from 'moe-ui';
import { gothicLolita, sliceOfLife } from 'moe-ui/themes';
import packagedArt from 'moe-ui/assets/cafe.webp';
import 'moe-ui/styles.css';
import 'moe-ui/themes.css';
import { twilight, WorkLabel } from './theme.js';
import './app.css';

const themes: Theme[] = [sliceOfLife, gothicLolita, twilight, baseTheme];
const options = themes.map(theme => ({ value: theme.id, label: theme.label }));

function App() {
  const [theme, setTheme] = useState<Theme>(sliceOfLife);
  const [title, setTitle] = useState('午後咖啡館');
  const [draft, setDraft] = useState(title);
  const [favorite, setFavorite] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  return <ThemeProvider theme={theme} className="consumer-app">
    <Container maxWidth="lg" padding="lg">
      <Toast.Provider duration={4000}>
        <Stack gap="lg">
          <Stack direction={{ base: 'column', sm: 'row' }} align="center" justify="space-between" gap="md">
            <div><h1>Moe UI</h1><p className="muted">本機安裝套件 · React 19</p></div>
            <Field label="Theme"><Select value={theme.id} options={options} onValueChange={id => setTheme(themes.find(item => item.id === id) ?? baseTheme)} /></Field>
          </Stack>
          <Tabs.Root defaultValue="overview">
            <Tabs.List aria-label="驗證項目"><Tabs.Trigger value="overview" label="作品"/><Tabs.Trigger value="form" label="表單"/></Tabs.List>
            <Tabs.Content value="overview">
              <Grid columns={{ base: 1, md: 2 }} gap="lg">
                <Card characterArt={{ src: packagedArt, alt: '內建咖啡店員素材' }}>
                  <Card.Header><WorkLabel>{title}</WorkLabel></Card.Header>
                  <Card.Body><Badge tone="success">已收藏</Badge><p className="muted">由安裝套件匯入的角色素材。</p></Card.Body>
                  <Card.Actions>
                    <Dialog.Root open={dialogOpen} onOpenChange={open => { setDialogOpen(open); if (open) setDraft(title); }}>
                      <Dialog.Trigger asChild><Button variant="primary">編輯作品</Button></Dialog.Trigger>
                      <Dialog.Content>
                        <Dialog.Title>編輯作品</Dialog.Title><Dialog.Description>切換主題可變更預設角色立繪。</Dialog.Description>
                        <Field label="作品名稱" required><Input value={draft} onChange={event => setDraft(event.target.value)} /></Field>
                        <Dialog.Actions>
                          <Dialog.Close asChild><Button>取消</Button></Dialog.Close>
                          <Button variant="primary" disabled={!draft.trim()} onClick={() => { setTitle(draft.trim()); setDialogOpen(false); setSaved(true); setToastOpen(true); }}>儲存</Button>
                        </Dialog.Actions>
                      </Dialog.Content>
                    </Dialog.Root>
                    <IconButton icon={favorite ? '♥' : '♡'} aria-label="最愛" aria-pressed={favorite} onClick={() => setFavorite(!favorite)} />
                  </Card.Actions>
                </Card>
                <Card><Card.Header><strong>作品清單</strong></Card.Header><Card.Body>
                  <List divider><ListItem leading={<Avatar alt="咖啡館" src={packagedArt} size={32} characterArt={null} />} trailing={<Chip size="sm" tone="success">已收藏</Chip>}><Link href="#works">{title}</Link></ListItem><ListItem>星光書信</ListItem></List>
                  <Pagination count={3} size="sm" characterArt={{ src: packagedArt }} />
                  <Breadcrumbs><Link href="#works">作品</Link><span aria-current="page">{title}</span></Breadcrumbs>
                  <BottomNavigation defaultValue="works"><BottomNavigation.Item value="works" icon="▦">作品</BottomNavigation.Item><BottomNavigation.Item value="favorites" icon="♡">收藏</BottomNavigation.Item></BottomNavigation>
                  <Stack direction="row" wrap>
                    <DropdownMenu.Root><DropdownMenu.Trigger asChild><Button>操作</Button></DropdownMenu.Trigger><DropdownMenu.Content characterArt={{ src: packagedArt }}><DropdownMenu.Item>查看作品</DropdownMenu.Item></DropdownMenu.Content></DropdownMenu.Root>
                    <Popover.Root><Popover.Trigger asChild><Button>面板</Button></Popover.Trigger><Popover.Content aria-label="作品面板">{title}<Popover.Close asChild><Button>關閉</Button></Popover.Close></Popover.Content></Popover.Root>
                    <Tooltip content="作品提示"><Button>提示</Button></Tooltip>
                  </Stack>
                </Card.Body></Card>
                <Grid.Item colSpan="full"><EmptyState title="尚未新增心得" description="目前主題提供的空狀態視覺。" /></Grid.Item>
              </Grid>
            </Tabs.Content>
            <Tabs.Content value="form">
              <Grid columns={{ base: 1, md: 2 }} gap="lg">
                <Card><Card.Header><strong>表單控制項</strong></Card.Header><Card.Body>
                  <Stack gap="md">
                    <Field label="暱稱"><Input defaultValue="Faryne" /></Field>
                    <Field label="遊玩狀態"><Select defaultValue="playing" options={[{ value:'playing', label:'遊玩中' },{ value:'done', label:'已完成' }]} /></Field>
                    <Field label="心得"><Textarea placeholder="記錄遊玩心得" rows={3}/></Field>
                    <Field label="公開收藏" layout="inline"><Checkbox defaultChecked /></Field>
                    <Field label="自動同步" layout="inline"><Switch /></Field>
                  </Stack>
                </Card.Body></Card>
                <Card><Card.Header><strong>回饋狀態</strong></Card.Header><Card.Body>
                  <Stack gap="md"><Alert tone="info" title="套件已安裝">元件與樣式皆由 npm tarball 提供。</Alert><Loading layout="inline" label="讀取資料中" /><Progress label="載入進度" value={65} showValue /><Skeleton variant="rounded" height={48} animation="wave" /><Button onClick={() => setToastOpen(true)}>顯示通知</Button></Stack>
                </Card.Body></Card>
              </Grid>
            </Tabs.Content>
          </Tabs.Root>
        </Stack>
        <Toast.Root open={toastOpen} onOpenChange={setToastOpen} tone="success"><Toast.Title>{saved ? '儲存成功' : '通知測試'}</Toast.Title><Toast.Description>{title}</Toast.Description><Toast.Actions><Toast.Close asChild><Button size="sm">關閉</Button></Toast.Close></Toast.Actions></Toast.Root><Toast.Viewport position="bottom-center" width={320} />
      </Toast.Provider>
    </Container>
  </ThemeProvider>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
