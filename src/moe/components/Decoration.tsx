import type { ReactNode } from 'react';
import { useMoePart } from '../theme.js';

export function Decoration({ part, children }: { part: string; children?: ReactNode }) {
  const attributes = useMoePart(part);
  if (children == null) return null;
  return <span {...attributes} aria-hidden="true" inert data-moe-decoration="">{children}</span>;
}
