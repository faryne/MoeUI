import type { ReactNode } from 'react';
import { Button, Card, Dialog, ThemeProvider, useMoePart, useMoeTheme, type Theme } from '@faryne/moe-ui';

// 自訂元件的 theme 欄位由消費端宣告，不需要修改 core。
declare module '@faryne/moe-ui' {
  interface ComponentThemeMap {
    'galgame.workCard': { corner?: ReactNode };
  }
}

export const teaTime = {
  id: 'tea-time', label: 'Tea time',
  tokens: {
    '--moe-bg': '#f8eee6', '--moe-surface': '#fffaf5', '--moe-ink': '#42302d',
    '--moe-muted': '#71605b', '--moe-accent': '#93485c', '--moe-on-accent': '#fff',
    '--moe-control-radius': '.7rem',
  },
  components: { 'galgame.workCard': { corner: '✿' } },
} satisfies Theme;

function GameCardCorner({ decoration }: { decoration?: ReactNode }) {
  const { theme } = useMoeTheme();
  const part = useMoePart('galgame-work-corner');
  const corner = decoration === undefined ? theme.components?.['galgame.workCard']?.corner : decoration;
  return corner == null ? null : <span {...part} aria-hidden="true" inert>{corner}</span>;
}

export function ThemeExtensionExample() {
  return (
    <ThemeProvider theme={teaTime} className="example-nested-theme">
      <Card>
        <Card.Body>
          <GameCardCorner />
          <h3>茶點收藏</h3>
          <p>獨立的 Tea time 主題與自訂作品卡角標。</p>
          <Dialog.Root>
            <Dialog.Trigger asChild><Button variant="primary">開啟 Tea time Dialog</Button></Dialog.Trigger>
            <Dialog.Content illustSlot={null} closeLabel="關閉視窗">
              <Dialog.Title>Tea time</Dialog.Title>
              <Dialog.Description>此視窗使用內層 ThemeProvider 的 tokens。</Dialog.Description>
              <Dialog.Actions><Dialog.Close asChild><Button>關閉</Button></Dialog.Close></Dialog.Actions>
            </Dialog.Content>
          </Dialog.Root>
        </Card.Body>
      </Card>
    </ThemeProvider>
  );
}
