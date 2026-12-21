import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { Alert, Badge, Button, Card, Container, EmptyState, Field, Grid, Input, List, ListItem, Loading, Select, Stack, Switch, Tabs, Toast, type Theme } from '@faryne/moe-ui';
import { genres, initialWorks, newWork, statuses, type Work } from './model';
import { useCatalogCollection, type LoadScenario, type RequestResult } from './useCatalogCollection';
import { DeleteWorkDialog, WorkEditor } from './WorkEditor';

const statusTabs = [
  { value: 'all', label: '全部' }, { value: 'backlog', label: '待遊玩' }, { value: 'playing', label: '遊玩中' }, { value: 'done', label: '已完成' },
];
const genreOptions = Object.entries(genres).map(([value, label]) => ({ value, label }));
const scenarios = [
  { value: 'current', label: '目前資料' }, { value: 'failure', label: '模擬讀取失敗' }, { value: 'empty', label: '模擬空清單' },
];

interface CatalogProps {
  themes: Theme[];
  onThemeChange: (value: string) => void;
}

export function Catalog({ themes, onThemeChange }: CatalogProps) {
  const { works, phase, pending, load, commit } = useCatalogCollection();
  const [status, setStatus] = useState('all');
  const [genre, setGenre] = useState('all');
  const [search, setSearch] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [editing, setEditing] = useState<Work | null>(null);
  const [deleting, setDeleting] = useState<Work | null>(null);
  const [scenario, setScenario] = useState<LoadScenario>('current');
  const [failNextWrite, setFailNextWrite] = useState(false);
  const [notice, setNotice] = useState<{ id: string; title: string; message: string }>();
  const triggerRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const busy = phase === 'loading' || pending;

  function matchesFilters(work: Work) {
    return (status === 'all' || work.status === status) && (genre === 'all' || work.genre === genre)
      && work.title.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
  }
  const visibleWorks = works.filter(matchesFilters);

  function notify(title: string, message: string) { setNotice({ id: crypto.randomUUID(), title, message }); }
  function clearFilters() { setStatus('all'); setGenre('all'); setSearch(''); }

  async function runScenario(mode: LoadScenario, source = works) {
    setScenario('current');
    setNotice(undefined);
    const result = await load(source, mode);
    if (result === 'success') notify('載入完成', `已取得 ${mode === 'empty' ? 0 : source.length} 部作品。`);
  }

  function resetDemo() {
    clearFilters(); setLayout('grid'); setFailNextWrite(false);
    void runScenario('current', initialWorks);
  }

  function openEditor(event: MouseEvent<HTMLButtonElement>, work: Work) {
    triggerRef.current = event.currentTarget;
    setEditing(work);
  }
  function openDelete(event: MouseEvent<HTMLButtonElement>, work: Work) {
    triggerRef.current = event.currentTarget;
    setDeleting(work);
  }

  const restoreFocus = useCallback(() => {
    const target = triggerRef.current?.isConnected ? triggerRef.current : headingRef.current;
    target?.focus({ preventScroll: true });
  }, []);

  async function write(update: (current: Work[]) => Work[]): Promise<RequestResult> {
    const fail = failNextWrite;
    setFailNextWrite(false);
    return commit(update, fail);
  }

  async function saveWork(work: Work): Promise<RequestResult> {
    const result = await write(current => current.some(item => item.id === work.id)
      ? current.map(item => item.id === work.id ? work : item) : [...current, work]);
    if (result === 'success') {
      setEditing(null);
      notify('儲存成功', `已儲存 ${work.title}${matchesFilters(work) ? '。' : '，目前篩選條件未包含該作品。'}`);
    }
    return result;
  }

  async function deleteWork(): Promise<RequestResult> {
    if (!deleting) return 'cancelled';
    const result = await write(current => current.filter(work => work.id !== deleting.id));
    if (result === 'success') { setDeleting(null); notify('刪除成功', `已移除 ${deleting.title}。`); }
    return result;
  }

  const workStatus = (work: Work) => (
    <Badge tone={work.status === 'done' ? 'success' : work.status === 'playing' ? 'info' : 'neutral'}
      icon={work.status === 'done' ? '◆' : work.status === 'playing' ? '●' : '○'}>{statuses[work.status]}</Badge>
  );
  const workActions = (work: Work) => <Stack direction="row" align="center" gap="xs" wrap>
    <Button variant="quiet" size="sm" disabled={busy} aria-label={`編輯 ${work.title}`} onClick={event => openEditor(event, work)}>編輯</Button>
    <Button variant="quiet" size="sm" disabled={busy} aria-label={`刪除 ${work.title}`} onClick={event => openDelete(event, work)}>刪除</Button>
  </Stack>;

  const results = <>
    <div className="filters">
      <Input className="search-field" type="search" aria-label="搜尋作品" value={search} placeholder="搜尋作品"
        leading={<span className="search-icon" aria-hidden="true" />} onChange={event => setSearch(event.target.value)} />
      <Select className="filter-select" aria-label="篩選類型" value={genre} onValueChange={setGenre}
        options={[{ value: 'all', label: '所有類型' }, ...genreOptions]} />
    </div>
    <Stack className="result-toolbar" direction="row" align="center" justify="space-between" wrap gap="sm">
      <p className="result-count" aria-live="polite">{phase === 'ready' ? `${visibleWorks.length} 部作品` : phase === 'loading' ? '正在讀取作品' : '無法取得作品'}</p>
      <Stack direction="row" gap="xs" role="group" aria-label="作品呈現方式">
        <Button size="sm" variant={layout === 'grid' ? 'primary' : 'quiet'} aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}>卡片檢視</Button>
        <Button size="sm" variant={layout === 'list' ? 'primary' : 'quiet'} aria-pressed={layout === 'list'} onClick={() => setLayout('list')}>列表檢視</Button>
      </Stack>
    </Stack>
    {phase === 'loading' ? <div className="catalog-state"><Loading size="lg" label="正在載入作品清單…" /></div>
      : phase === 'error' ? <div className="catalog-state"><Alert tone="danger" title="載入作品失敗" announce="assertive"
        actions={<Button variant="primary" onClick={() => void runScenario('current')}>重試</Button>}>模擬資料服務暫時無法使用，重試後會載入目前資料。</Alert></div>
      : !works.length ? <EmptyState title="尚未收藏作品" description="新增第一部喜歡的作品吧。"
        actions={<Button variant="primary" onClick={event => openEditor(event, newWork())}>新增第一部作品</Button>} />
      : !visibleWorks.length ? <EmptyState title="找不到符合條件的作品" description="試著修改關鍵字或清除篩選條件。"
        actions={<Button onClick={clearFilters}>清除篩選</Button>} />
      : layout === 'grid' ? <Grid className="work-grid" columns={{ base: 1, sm: 2, md: 3 }} gap="clamp(.85rem, 2vw, 1.25rem)">
        {visibleWorks.map(work => <Card key={work.id}>
          <Card.Cover className="cover-wrap"><img src={work.cover} alt="" width="720" height="480" /></Card.Cover>
          <Card.Body className="work-info">
            <span className="work-genre">{genres[work.genre]}</span><h2>{work.title}</h2>
            <Card.Actions className="work-actions">{workStatus(work)}{workActions(work)}</Card.Actions>
          </Card.Body>
        </Card>)}
      </Grid> : <List className="work-list" divider aria-label="作品清單">
        {visibleWorks.map(work => <ListItem key={work.id} selected={editing?.id === work.id}
          leading={<img className="work-list-cover" src={work.cover} alt="" width="720" height="480" />}
          trailing={<>{workStatus(work)}{workActions(work)}</>}>
          <span className="work-genre">{genres[work.genre]}</span><h2 className="work-list-title">{work.title}</h2>
        </ListItem>)}
      </List>}
  </>;

  return <Toast.Provider label="通知">
    <Container className="catalog" maxWidth="72rem" padding="clamp(1rem, 2.5vw, 1.5rem)">
      <main aria-labelledby="catalog-heading">
        <header className="catalog-heading">
          <div><p className="catalog-kicker"><span aria-hidden="true">✦</span> Galgame</p><h1 id="catalog-heading" tabIndex={-1} ref={headingRef}>作品清單</h1></div>
          <Button variant="primary" leading="＋" disabled={phase !== 'ready' || pending} onClick={event => openEditor(event, newWork())}>新增作品</Button>
        </header>
        <details className="scenario-panel" open>
          <summary>示範操作情境</summary>
          <p>使用本機模擬資料，編輯內容會保留於本分頁。可重設為初始作品。</p>
          <Stack direction="row" align="end" wrap gap="sm" className="scenario-controls">
            <Field label="資料情境" disabled={pending} className="scenario-select">
              <Select size="sm" value={scenario} options={scenarios} onValueChange={value => setScenario(value as LoadScenario)} />
            </Field>
            <Button size="sm" onClick={() => void runScenario(scenario)} loading={phase === 'loading'} disabled={pending}>載入情境</Button>
            <Button size="sm" variant="quiet" disabled={pending} onClick={resetDemo}>重設示範資料</Button>
            <Field layout="inline" label="下次儲存／刪除失敗" disabled={busy} className="scenario-switch">
              <Switch size="sm" checked={failNextWrite} onCheckedChange={setFailNextWrite} />
            </Field>
          </Stack>
        </details>
        <Tabs.Root value={status} onValueChange={setStatus}>
          <Tabs.List aria-label="依遊玩狀態篩選">
            {statusTabs.map(option => <Tabs.Trigger key={option.value} value={option.value} label={option.label}
              count={works.filter(work => option.value === 'all' || work.status === option.value).length} />)}
          </Tabs.List>
          {statusTabs.map(option => <Tabs.Content key={option.value} value={option.value}>{option.value === status && results}</Tabs.Content>)}
        </Tabs.Root>
        {editing && <WorkEditor key={editing.id} work={editing} themes={themes} pending={pending} onThemeChange={onThemeChange}
          onSave={saveWork} onClose={() => setEditing(null)} restoreFocus={restoreFocus} />}
        {deleting && <DeleteWorkDialog key={deleting.id} work={deleting} pending={pending} onDelete={deleteWork}
          onClose={() => setDeleting(null)} restoreFocus={restoreFocus} />}
      </main>
    </Container>
    {notice && <Toast.Root key={notice.id} tone="success" defaultOpen onOpenChange={open => { if (!open) setNotice(current => current?.id === notice.id ? undefined : current); }}>
      <Toast.Title>{notice.title}</Toast.Title><Toast.Description>{notice.message}</Toast.Description>
      <Toast.Actions><Toast.Close aria-label="關閉通知">關閉</Toast.Close></Toast.Actions>
    </Toast.Root>}
    <Toast.Viewport label="通知（{hotkey}）" />
  </Toast.Provider>;
}
