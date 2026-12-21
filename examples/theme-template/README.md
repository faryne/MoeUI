# Starlight Theme 範本

安裝 `@faryne/moe-ui`、React 19 與 ReactDOM 後，可將整個範本資料夾放進自己的專案。
匯入 `theme.tsx` 中的 `starlightTheme`，或使用 `Demo.tsx` 的 `ThemeTemplateDemo`。

範本預設沒有角色圖片。若要配置立繪，請使用自行準備且獲授權的圖片：

```tsx
import { createStarlightTheme } from './theme.js';

export const myTheme = createStarlightTheme({
  src: '/my-art/guide.webp',
  alt: '我的角色',
  width: 600,
  height: 900,
});
```

`TemplateOverrides` 可接收 `guestArt`，用於實例覆寫示範。未傳入圖片時元件仍可正常使用。

網站預覽圖像不提供下載，且不在範本的 MIT 授權範圍內。
