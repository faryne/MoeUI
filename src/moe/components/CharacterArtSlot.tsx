import { useMoePart, type CharacterArt } from '../theme.js';

// 元件自行決定排版，角色圖共用相同的公開部位與替代文字語意。
export function CharacterArtSlot({ part, art }: { part: string; art?: CharacterArt | null }) {
  const attributes = useMoePart(part);
  return art ? <span {...attributes}><img src={art.src} alt={art.alt ?? ''} /></span> : null;
}
