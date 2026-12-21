'use client';

import { Button, Dialog, Input } from '@faryne/moe-ui';

export default function DialogExample() {
  return <Dialog.Root>
    <Dialog.Trigger asChild><Button>編輯作品</Button></Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>作品資料</Dialog.Title>
      <Dialog.Description>測試 Client Component 與 portal。</Dialog.Description>
      <Input aria-label="作品名稱" defaultValue="星光書信" />
      <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
    </Dialog.Content>
  </Dialog.Root>;
}
