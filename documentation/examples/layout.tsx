import { useState } from 'react';
import { Badge, Button, Card, Container, Grid, List, ListItem, Stack, ThemeProvider, useMoeTheme, type ListDensity, type StackDirection, type Theme } from 'moe-ui';

export function ContainerCentered() {
  return <Container maxWidth={360} padding="md" style={{ border: '1px dashed var(--moe-border)', background: 'var(--moe-surface)' }}>
    <Card><Card.Body><strong>置中的作品內容</strong><p>容器寬度上限為 360px。</p></Card.Body></Card>
  </Container>;
}

export function ContainerFluid() {
  const [fluid, setFluid] = useState(false);
  return <Stack gap="sm">
    <Button onClick={() => setFluid(!fluid)} aria-pressed={fluid}>{fluid ? '滿版寬度' : '限制寬度'}</Button>
    <Container maxWidth={300} fluid={fluid} padding="lg" style={{ background: 'var(--moe-tint)', border: '1px dashed var(--moe-border)' }}>
      <Card><Card.Body>點擊按鈕切換 fluid，水平留白仍然保留。</Card.Body></Card>
    </Container>
  </Stack>;
}

export function ContainerTheme() {
  const theme: Theme = { id: 'compact-layout', label: 'Compact layout',
    tokens: { '--moe-space-md': '1.5rem' }, components: { container: { maxWidth: 420, padding: 'md' } },
  };
  return <ThemeProvider theme={theme} style={{ padding: 16 }}>
    <Container style={{ border: '1px dashed var(--moe-border)' }}>
      <Card><Card.Body>使用自訂 Theme 提供的容器寬度與留白。</Card.Body></Card>
    </Container>
  </ThemeProvider>;
}

export function StackDirectionExample() {
  const [direction, setDirection] = useState<StackDirection>('row');
  return <Stack gap="sm">
    <Button onClick={() => setDirection(direction === 'row' ? 'column' : 'row')}>切換方向（{direction}）</Button>
    <Stack direction={direction} gap="md" align="stretch" wrap>
      <Card><Card.Body>收藏作品</Card.Body></Card>
      <Card><Card.Body>遊玩進度</Card.Body></Card>
      <Card><Card.Body>作品心得</Card.Body></Card>
    </Stack>
  </Stack>;
}

export function StackResponsiveExample() {
  return <Stack direction={{ base: 'column', sm: 'row' }} gap="lg" align="center" justify="space-between">
    <div><strong>午後咖啡館</strong><p style={{ margin: '.35rem 0 0' }}>窄版改為直向排列。</p></div>
    <Stack direction="row" gap="sm" wrap><Button>詳細資料</Button><Button variant="primary">開始遊玩</Button></Stack>
  </Stack>;
}

export function StackWrapExample() {
  const [wrap, setWrap] = useState(true);
  return <Stack gap="sm">
    <Button onClick={() => setWrap(!wrap)} aria-pressed={wrap}>{wrap ? '允許換行' : '單行排列'}</Button>
    <Container maxWidth={330} padding="none" style={{ overflowX: 'auto', border: '1px dashed var(--moe-border)' }}>
      <Stack direction="row" gap="sm" wrap={wrap}>
        {['全部作品', '戀愛冒險', '懸疑推理', '日常系', '收藏'].map(label => <Button key={label} style={{ flexShrink: 0 }}>{label}</Button>)}
      </Stack>
    </Container>
  </Stack>;
}

export function GridResponsiveExample() {
  return <Grid columns={{ base: 1, sm: 2, lg: 3 }} gap="md">
    {['午後咖啡館', '星光書信', '雨天的車站'].map((title, i) => <Card key={title}>
      <Card.Body><strong>{title}</strong><p>作品 {i + 1}</p></Card.Body>
    </Card>)}
  </Grid>;
}

export function GridAutoExample() {
  const [narrow, setNarrow] = useState(false);
  return <Stack gap="sm">
    <Button aria-pressed={narrow} onClick={() => setNarrow(!narrow)}>{narrow ? '恢復容器寬度' : '縮小容器'}</Button>
    <Container maxWidth={narrow ? 340 : 'none'} padding="none">
      <Grid minItemWidth={170} gap="sm">
        {['收藏', '遊玩中', '已完成', '待遊玩'].map(title => <Card key={title}><Card.Body>{title}</Card.Body></Card>)}
      </Grid>
    </Container>
  </Stack>;
}

export function GridSpansExample() {
  const [expanded, setExpanded] = useState(false);
  return <Stack gap="sm">
    <Button onClick={() => setExpanded(!expanded)} aria-pressed={expanded}>{expanded ? '還原欄寬' : '滿列焦點作品'}</Button>
    <Grid columns={{ base: 2, md: 3 }} gap="sm">
      <Grid.Item colSpan={expanded ? 'full' : { base: 1, md: 2 }} rowSpan={expanded ? 1 : 2}>
        <Card style={{ height: '100%' }}><Card.Body>焦點作品</Card.Body></Card>
      </Grid.Item>
      <Grid.Item><Card><Card.Body>星光書信</Card.Body></Card></Grid.Item>
      <Grid.Item><Card><Card.Body>雨天車站</Card.Body></Card></Grid.Item>
      <Grid.Item colSpan="full"><Card><Card.Body>滿列的作品說明</Card.Body></Card></Grid.Item>
    </Grid>
  </Stack>;
}

export function ListBasicExample() {
  const works = [
    { title: '午後咖啡館', cover: './assets/cafe-cover.webp', state: '遊玩中' },
    { title: '星光書信', cover: './assets/bookshop-cover.webp', state: '未開始' },
    { title: '雨天的車站', cover: './assets/station-cover.webp', state: '已完成' },
  ];
  return <List divider aria-label="作品清單">
    {works.map(work => <ListItem key={work.title} leading={<img src={work.cover} alt="" style={{ width: 64, aspectRatio: 1.6, objectFit: 'cover', borderRadius: 'var(--moe-cover-radius)', display: 'block' }} />}
      trailing={<Badge tone={work.state === '已完成' ? 'success' : 'neutral'}>{work.state}</Badge>}>
      <strong>{work.title}</strong><div style={{ color: 'var(--moe-muted)', fontSize: '.85rem' }}>戀愛冒險</div>
    </ListItem>)}
  </List>;
}

export function ListMarkersExample() {
  const [ordered, setOrdered] = useState(true);
  const [density, setDensity] = useState<ListDensity>('comfortable');
  const items = ['新增作品', '設定遊玩狀態', '完成收藏'];
  return <Stack gap="sm">
    <Stack direction="row" gap="sm" wrap>
      <Button onClick={() => setOrdered(!ordered)}>{ordered ? '有序清單' : '無序清單'}</Button>
      <Button onClick={() => setDensity(density === 'compact' ? 'comfortable' : 'compact')}>{density === 'compact' ? '精簡間距' : '舒適間距'}</Button>
    </Stack>
    {ordered ? <List as="ol" markers density={density}>{items.map(item => <ListItem key={item}>{item}</ListItem>)}</List>
      : <List markers density={density}>{items.map(item => <ListItem key={item}>{item}</ListItem>)}</List>}
  </Stack>;
}

export function ListSelectionExample() {
  const [selected, setSelected] = useState('午後咖啡館');
  return <List divider density="compact" aria-label="選擇作品">
    {['午後咖啡館', '星光書信', '雨天車站'].map(title => <ListItem key={title} selected={selected === title}
      aria-current={selected === title ? 'true' : undefined} trailing={<Button size="sm" aria-pressed={selected === title}
        onClick={() => setSelected(title)} variant={selected === title ? 'primary' : 'quiet'}>{selected === title ? '已選取' : '選取'}</Button>}>
      {title}
    </ListItem>)}
  </List>;
}

export function ListCharacterArtExample() {
  const { theme } = useMoeTheme();
  const [mode, setMode] = useState<'theme' | 'custom' | 'none'>('theme');
  const listTheme: Theme = {
    ...theme,
    components: { ...theme.components, list: {
      ...theme.components?.list,
      characterArt: theme.components?.dialog?.characterArt ?? { src: './assets/cafe-character.webp', alt: '咖啡店員' },
    } },
  };
  const characterArt = mode === 'theme' ? undefined : mode === 'none' ? null
    : { src: './assets/curator.webp', alt: '觀星館員' };
  return <ThemeProvider theme={listTheme} style={{ background: 'transparent' }}>
    <Stack gap="md">
      <Stack direction="row" gap="xs" wrap>
        <Button size="sm" aria-pressed={mode === 'theme'} onClick={() => setMode('theme')}>主題立繪</Button>
        <Button size="sm" aria-pressed={mode === 'custom'} onClick={() => setMode('custom')}>替換立繪</Button>
        <Button size="sm" aria-pressed={mode === 'none'} onClick={() => setMode('none')}>取消立繪</Button>
      </Stack>
      <List as="ol" divider characterArt={characterArt} aria-label="觀星館推薦作品">
        <ListItem trailing={<Badge tone="success">推薦</Badge>}>午後咖啡館</ListItem>
        <ListItem>星光書信</ListItem>
        <ListItem>雨天的車站</ListItem>
      </List>
    </Stack>
  </ThemeProvider>;
}
