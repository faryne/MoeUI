import { useState } from 'react';
import { Button, IconButton, Card, Tabs, Dialog, Input, Field, Badge } from 'moe-ui';

export function ButtonVariants() {
  return <div className="demo-row">
    <Button variant="primary">收藏作品</Button>
    <Button variant="secondary">編輯</Button>
    <Button variant="quiet">取消</Button>
    <Button variant="destructive">刪除</Button>
  </div>;
}

export function ButtonSizes() {
  return <div className="demo-row">
    <Button size="sm" leading="＋">新增</Button>
    <Button size="md" trailing="→">詳細資料</Button>
    <Button size="lg" decoration="✧">開始遊玩</Button>
    <Button variant="primary" decoration={null}>無裝飾</Button>
  </div>;
}

export function ButtonStates() {
  const [saved, setSaved] = useState(false);
  return <div className="demo-row">
    <Button variant="primary" onClick={() => setSaved(!saved)}>{saved ? '已收藏' : '收藏'}</Button>
    <Button loading>儲存中</Button>
    <Button disabled>尚未解鎖</Button>
  </div>;
}

export function IconButtonActions() {
  return <div className="demo-row">
    <IconButton icon="♡" aria-label="收藏" variant="primary" />
    <IconButton icon="✎" aria-label="編輯" variant="secondary" />
    <IconButton icon="×" aria-label="刪除" variant="destructive" />
  </div>;
}

export function IconButtonToggle() {
  const [active, setActive] = useState(false);
  return <div className="demo-row">
    <IconButton icon={active ? '♥' : '♡'} aria-label="收藏作品" aria-pressed={active}
      onClick={() => setActive(!active)} />
    <span>{active ? '已收藏' : '尚未收藏'}</span>
  </div>;
}

export function IconButtonSizes() {
  return <div className="demo-row">
    <IconButton size="sm" icon="☆" aria-label="小尺寸" />
    <IconButton size="md" icon="☆" aria-label="中尺寸" />
    <IconButton size="lg" icon="☆" aria-label="大尺寸" />
    <IconButton icon="☆" aria-label="處理中" loading />
    <IconButton icon="☆" aria-label="無法操作" disabled />
  </div>;
}

export function CardCover() {
  return <Card style={{ maxWidth: 260 }}>
    <Card.Cover><img src="./assets/cafe-cover.webp" alt="午後咖啡館作品封面" /></Card.Cover>
    <Card.Body><strong>午後咖啡館</strong><p>日常系・戀愛冒險</p></Card.Body>
    <Card.Footer><Badge tone="success">已完成</Badge></Card.Footer>
  </Card>;
}

export function CardActions() {
  return <Card>
    <Card.Header><strong>星光書信</strong></Card.Header>
    <Card.Body>與書館中神祕的少女交換信件。</Card.Body>
    <Card.Actions><Button variant="primary">開始遊玩</Button><Button>詳細資料</Button></Card.Actions>
  </Card>;
}

export function CardCharacterArt() {
  return <Card characterArt={{ src: './assets/curator.webp' }}>
    <Card.Header><strong>觀星館的新作品</strong></Card.Header>
    <Card.Body><p>今晚一起觀察星空吧。</p><Button size="sm">查看收藏</Button></Card.Body>
  </Card>;
}

export function TabsBasic() {
  return <Tabs.Root defaultValue="all">
    <Tabs.List aria-label="作品狀態">
      <Tabs.Trigger value="all" label="全部" count={12} />
      <Tabs.Trigger value="playing" label="遊玩中" count={3} />
      <Tabs.Trigger value="done" label="已完成" count={9} />
    </Tabs.List>
    <Tabs.Content value="all">全部 12 部作品</Tabs.Content>
    <Tabs.Content value="playing">目前遊玩中 3 部</Tabs.Content>
    <Tabs.Content value="done">已完成 9 部</Tabs.Content>
  </Tabs.Root>;
}

export function TabsControlled() {
  const [value, setValue] = useState('story');
  return <div className="demo-stack">
    <Tabs.Root value={value} onValueChange={setValue} activationMode="manual" orientation="horizontal">
      <Tabs.List aria-label="作品資訊">
        <Tabs.Trigger value="story" label="劇情" />
        <Tabs.Trigger value="characters" label="角色" />
      </Tabs.List>
      <Tabs.Content value="story">在雨天的車站遇見她。</Tabs.Content>
      <Tabs.Content value="characters">車站的少女</Tabs.Content>
    </Tabs.Root>
    <Button size="sm" onClick={() => setValue(value === 'story' ? 'characters' : 'story')}>切換分頁</Button>
  </div>;
}

export function TabsCustom() {
  return <Tabs.Root defaultValue="favorites" orientation="horizontal">
    <Tabs.List aria-label="收藏分類">
      <Tabs.Trigger value="favorites"><span aria-hidden="true">♥ </span>最愛</Tabs.Trigger>
      <Tabs.Trigger value="later"><span aria-hidden="true">◇ </span>待玩</Tabs.Trigger>
      <Tabs.Trigger value="locked" disabled>未解鎖</Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="favorites">午後咖啡館</Tabs.Content>
    <Tabs.Content value="later">星光書信</Tabs.Content>
  </Tabs.Root>;
}

export function DialogDefault() {
  return <Dialog.Root>
    <Dialog.Trigger asChild><Button variant="primary">新增作品</Button></Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>收藏新作品</Dialog.Title>
      <Dialog.Description>角色立繪由目前 Theme 提供。</Dialog.Description>
      <Field label="作品名稱" required><Input placeholder="輸入作品名稱" /></Field>
      <Dialog.Actions><Dialog.Close asChild><Button>取消</Button></Dialog.Close>
        <Dialog.Close asChild><Button variant="primary">收藏</Button></Dialog.Close></Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>;
}

export function DialogCharacterArt() {
  return <Dialog.Root>
    <Dialog.Trigger asChild><Button>開啟自訂角色 Dialog</Button></Dialog.Trigger>
    <Dialog.Content characterArt={{ src: './assets/curator.webp', alt: '觀星館員', side: 'left' }} presentation="stage">
      <Dialog.Title>觀星紀錄</Dialog.Title>
      <Dialog.Description>這個實例使用獨立的立繪與舞台版型。</Dialog.Description>
      <Field label="觀測地點"><Input defaultValue="星見丘" /></Field>
      <Dialog.Actions><Dialog.Close asChild><Button variant="primary">確定</Button></Dialog.Close></Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>;
}

export function DialogPlain() {
  return <Dialog.Root>
    <Dialog.Trigger asChild><Button variant="destructive">移除作品</Button></Dialog.Trigger>
    <Dialog.Content characterArt={null} presentation="standard">
      <Dialog.Title>移除收藏？</Dialog.Title>
      <Dialog.Description>這個 Dialog 使用純文字版型。</Dialog.Description>
      <Dialog.Actions><Dialog.Close asChild><Button>保留</Button></Dialog.Close>
        <Dialog.Close asChild><Button variant="destructive">移除</Button></Dialog.Close></Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>;
}
