import { useState } from 'react';
import { Button, IconButton, Card, Tabs, Dialog, useMoeTheme, type IllustSlotInput } from '@faryne/moe-ui';
import cafe from '../../catalog/covers/cafe.webp';
import { ThemeExtensionExample } from './ThemeExtension';
import './examples.css';

export function M2aExamples() {
  const { theme } = useMoeTheme();
  const [liked, setLiked] = useState(false);
  const [name, setName] = useState('放學後的咖啡香');
  const [characterArtSide, setCharacterArtSide] = useState<'left' | 'right' | 'default'>('default');
  const [showCharacterArt, setShowCharacterArt] = useState(true);
  const portrait = theme.components?.dialog?.illustSlot;
  const illustSlot: IllustSlotInput | null | undefined = showCharacterArt ? characterArtSide === 'default' ? portrait : { presentation: { mode: 'flow', layout: 'side', anchor: characterArtSide === 'left' ? 'left-center' : 'right-center' } } : null;

  return (
    <main className="catalog component-examples" aria-labelledby="examples-heading">
      <header className="catalog-heading">
        <h1 id="examples-heading">元件範例</h1>
      </header>
      <section className="example-section" aria-labelledby="buttons-heading">
        <h2 id="buttons-heading">Button / IconButton</h2>
        <div className="example-controls">
          <Button variant="primary" leading="＋">新增</Button>
          <Button>取消</Button>
          <Button variant="quiet">檢視</Button>
          <Button variant="destructive">刪除</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
          <Button variant="primary" loading>儲存中</Button>
          <IconButton icon={liked ? '♥' : '♡'} aria-label="收藏作品" aria-pressed={liked} onClick={() => setLiked((value) => !value)} />
          <IconButton icon="✦" aria-label="更多資訊" size="lg" variant="primary" />
        </div>
      </section>
      <section className="example-section" aria-labelledby="cards-heading">
        <h2 id="cards-heading">Card</h2>
        <div className="example-cards">
          <Card>
            <Card.Cover><img src={cafe} alt="" /></Card.Cover>
            <Card.Body><h3>放學後的咖啡香</h3><p>日常</p></Card.Body>
            <Card.Footer><Card.Actions><Button variant="quiet">檢視</Button><Button size="sm">收藏</Button></Card.Actions></Card.Footer>
          </Card>
          <Card illustSlot={portrait ?? null}>
            <Card.Header><h3>角色插槽</h3></Card.Header>
            <Card.Body><p>Card 的 illustSlot 可以使用 theme 預設圖，也可以由呼叫端指定。</p></Card.Body>
          </Card>
          <Card decoration={null} illustSlot={null}>
            <Card.Header><h3>清空插槽</h3></Card.Header>
            <Card.Body><p>實例將裝飾與角色插槽設定為 null。</p></Card.Body>
          </Card>
        </div>
      </section>
      <section className="example-section" aria-labelledby="tabs-heading">
        <h2 id="tabs-heading">Tabs</h2>
        <Tabs.Root defaultValue="intro">
          <Tabs.List aria-label="作品資訊">
            <Tabs.Trigger value="intro" label="簡介" />
            <Tabs.Trigger value="characters" label="角色" count={3} />
            <Tabs.Trigger value="locked" label="已停用" disabled />
          </Tabs.List>
          <Tabs.Content value="intro" className="example-tab-panel">故事從放學後的一間咖啡店開始。</Tabs.Content>
          <Tabs.Content value="characters" className="example-tab-panel">主角、咖啡店員與書館館主。</Tabs.Content>
          <Tabs.Content value="locked" className="example-tab-panel">尚無內容。</Tabs.Content>
        </Tabs.Root>
      </section>
      <section className="example-section" aria-labelledby="dialog-heading">
        <h2 id="dialog-heading">Dialog</h2>
        <Dialog.Root>
          <Dialog.Trigger asChild><Button variant="primary">開啟角色 Dialog</Button></Dialog.Trigger>
          <Dialog.Content closeLabel="關閉視窗" illustSlot={illustSlot}>
            <Dialog.Title>編輯作品</Dialog.Title>
            <Dialog.Description>可在視窗內切換立繪位置或清空圖片。</Dialog.Description>
            <div className="example-dialog-fields">
              <label>作品名稱<input value={name} onChange={(event) => setName(event.target.value)} /></label>
              <label>立繪位置
                <select aria-label="範例立繪位置" value={characterArtSide} onChange={(event) => setCharacterArtSide(event.target.value as 'left' | 'right' | 'default')}>
                  <option value="default">跟隨主題</option><option value="left">左側</option><option value="right">右側</option>
                </select>
              </label>
              <label><input type="checkbox" checked={showCharacterArt} onChange={(event) => setShowCharacterArt(event.target.checked)} /> 顯示立繪</label>
            </div>
            <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
          </Dialog.Content>
        </Dialog.Root>
      </section>
      <section className="example-section" aria-labelledby="extension-heading">
        <h2 id="extension-heading">Theme 擴充</h2>
        <ThemeExtensionExample />
      </section>
    </main>
  );
}
