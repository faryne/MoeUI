import { useState } from 'react';
import { Badge, Alert, Loading, EmptyState, Toast, Button } from 'moe-ui';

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
