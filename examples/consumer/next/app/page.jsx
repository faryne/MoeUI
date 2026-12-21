import { Button, ThemeProvider } from '@faryne/moe-ui';
import { sliceOfLife } from '@faryne/moe-ui/themes';
import DialogExample from './dialog-example';

// Server Component：直接從公開入口匯入 client 元件和可序列化的 Theme。
export default function Page() {
  return <ThemeProvider theme={sliceOfLife}>
    <h1>Moe UI · Next.js App Router</h1>
    <Button variant="primary">收藏作品</Button>
    <DialogExample />
  </ThemeProvider>;
}
