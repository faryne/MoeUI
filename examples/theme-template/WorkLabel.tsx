import type { ReactNode } from 'react';
import { useMoePart, useMoeTheme } from '@faryne/moe-ui';

export function WorkLabel({ children }: { children: ReactNode }) {
  const { theme } = useMoeTheme();
  const part = useMoePart('starlight-work-label');
  const symbolPart = useMoePart('starlight-work-label-symbol');
  const symbol = theme.components?.['starlight.workLabel']?.symbol;
  return <strong {...part}>{symbol != null && <span {...symbolPart} aria-hidden="true">{symbol}</span>}{children}</strong>;
}
