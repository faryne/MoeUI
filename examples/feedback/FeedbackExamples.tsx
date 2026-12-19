import { useState } from 'react';
import { Alert, Badge, Button, EmptyState, Loading, Toast, useMoeTheme, type FeedbackTone } from 'moe-ui';
import './feedback.css';

const tones: { tone: FeedbackTone; label: string }[] = [
  { tone: 'neutral', label: '一般' }, { tone: 'info', label: '資訊' }, { tone: 'success', label: '成功' },
  { tone: 'warning', label: '提醒' }, { tone: 'danger', label: '錯誤' },
];

export function FeedbackExamples() {
  const { theme } = useMoeTheme();
  const portrait = theme.components?.dialog?.characterArt ?? null;
  const [notice, setNotice] = useState<{ id: string; tone: FeedbackTone }>();
  const [retried, setRetried] = useState(0);

  function notify(tone: FeedbackTone) { setNotice({ id: crypto.randomUUID(), tone }); }
  function retry() { setRetried((count) => count + 1); notify('success'); }

  return (
    <Toast.Provider label="通知" duration={6500}>
      <main className="catalog feedback-examples" aria-labelledby="feedback-examples-title">
        <header className="catalog-heading"><h1 id="feedback-examples-title">回饋元件</h1></header>
        <section className="feedback-example-section">
          <h2>Badge</h2>
          <div className="feedback-examples-row">
            {tones.map(({ tone, label }) => <Badge key={tone} tone={tone}>{label}</Badge>)}
            <Badge tone="success" icon="✓" size="lg">已完成</Badge>
          </div>
        </section>
        <section className="feedback-example-section">
          <h2>Alert</h2>
          <div className="feedback-examples-grid">
            <Alert title="同步完成" tone="success">作品清單已更新。</Alert>
            <Alert title="原創角色" characterArt={portrait} tone="info">角色素材可由 theme 或實例指定。</Alert>
            <Alert title="尚未儲存" tone="warning">你還有未儲存的編輯內容。</Alert>
            <Alert title="載入失敗" tone="danger" actions={<Button variant="quiet" onClick={retry}>重試</Button>}>
              無法取得作品資料。{retried > 0 && ` 已重試 ${retried} 次。`}
            </Alert>
          </div>
        </section>
        <section className="feedback-example-section">
          <h2>Toast</h2>
          <div className="feedback-examples-row">
            {tones.map(({ tone, label }) => <Button key={tone} variant={tone === 'danger' ? 'destructive' : 'secondary'} onClick={() => notify(tone)}>顯示{label}通知</Button>)}
          </div>
        </section>
        <section className="feedback-example-section">
          <h2>Loading</h2>
          <div className="feedback-examples-row">
            <Loading label="載入中" size="sm" /><Loading label="正在取得作品" /><Loading characterArt={portrait} label="角色載入提示" />
          </div>
        </section>
        <section className="feedback-example-section">
          <h2>EmptyState</h2>
          <div className="feedback-examples-grid">
            <EmptyState title="收藏清單是空的" description="新增一部想玩的作品。" actions={<Button onClick={() => notify('info')} variant="primary">新增作品</Button>} />
            <EmptyState title="尚無資料" characterArt={null} icon={null} actions={<Button onClick={retry}>重新整理</Button>} />
          </div>
        </section>
      </main>
      {notice && <Toast.Root key={notice.id} tone={notice.tone} defaultOpen type="foreground"
        onOpenChange={(open) => { if (!open) setNotice((current) => current?.id === notice.id ? undefined : current); }}>
        <Toast.Title>{tones.find(({ tone }) => tone === notice.tone)?.label}通知</Toast.Title>
        <Toast.Description>作品清單的操作已回報結果。</Toast.Description>
        <Toast.Actions>
          {notice.tone === 'danger' && <Toast.Action altText="可在載入失敗提示中重試" asChild><Button variant="quiet" onClick={retry}>重試</Button></Toast.Action>}
          <Toast.Close asChild><Button variant="quiet">關閉</Button></Toast.Close>
        </Toast.Actions>
      </Toast.Root>}
      <Toast.Viewport label="通知（{hotkey}）" />
    </Toast.Provider>
  );
}
