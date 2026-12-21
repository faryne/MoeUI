import { useCallback, useEffect, useRef, useState } from 'react';
import { genres, initialWorks, statuses, type Work, type WorkFields } from './model';

export type LoadScenario = 'current' | 'empty' | 'failure';
export type RequestResult = 'success' | 'failure' | 'cancelled';
export type LoadPhase = 'loading' | 'ready' | 'error';

const storageKey = 'moe-ui.catalog.v1';
interface SavedWork extends WorkFields { id: string; coverId: string }

function readWorks(): Work[] {
  try {
    const data = sessionStorage.getItem(storageKey);
    if (!data) return initialWorks;
    const stored: unknown = JSON.parse(data);
    if (!Array.isArray(stored) || !stored.every((work): work is SavedWork =>
      work && typeof work.id === 'string' && typeof work.title === 'string'
      && typeof work.status === 'string' && Object.hasOwn(statuses, work.status)
      && typeof work.genre === 'string' && Object.hasOwn(genres, work.genre))) return initialWorks;
    return stored.map(({ id, title, status, genre, coverId }) => ({ id, title, status, genre,
      cover: initialWorks.find(work => work.id === coverId)?.cover ?? initialWorks[0].cover,
    }));
  } catch { return initialWorks; }
}

function storeWorks(works: Work[]) {
  try {
    // 封面以 fixture ID 保存，重新 build 時即使資產 URL 改變仍可正確載入。
    const saved: SavedWork[] = works.map(({ cover, ...work }) => ({ ...work,
      coverId: initialWorks.find(item => item.cover === cover)?.id ?? initialWorks[0].id,
    }));
    sessionStorage.setItem(storageKey, JSON.stringify(saved));
  } catch { // 瀏覽器可能禁用儲存空間，此時仍可操作記憶體中的示範資料。
  }
}

function waitForRequest(signal: AbortSignal, duration: number) {
  return new Promise<boolean>(resolve => {
    if (signal.aborted) { resolve(false); return; }
    const timer = window.setTimeout(() => { signal.removeEventListener('abort', cancel); resolve(true); }, duration);
    function cancel() { window.clearTimeout(timer); resolve(false); }
    signal.addEventListener('abort', cancel, { once: true });
  });
}

// 以可取消的本機請求模擬資料服務，提供可重現的 loading/error/retry 情境。
export function useCatalogCollection() {
  const [works, setWorks] = useState(readWorks);
  const [phase, setPhase] = useState<LoadPhase>('loading');
  const [pending, setPending] = useState(false);
  const reading = useRef<AbortController | null>(null);
  const writing = useRef<AbortController | null>(null);

  const load = useCallback(async (source: Work[], scenario: LoadScenario): Promise<RequestResult> => {
    if (writing.current) return 'cancelled';
    reading.current?.abort();
    const controller = new AbortController();
    reading.current = controller;
    setPhase('loading');
    try {
      if (!await waitForRequest(controller.signal, 650)) return 'cancelled';
      if (scenario === 'failure') { setPhase('error'); return 'failure'; }
      setWorks(scenario === 'empty' ? [] : source);
      setPhase('ready');
      return 'success';
    } finally {
      if (reading.current === controller) reading.current = null;
    }
  }, []);

  useEffect(() => {
    void load(readWorks(), 'current');
    return () => { reading.current?.abort(); writing.current?.abort(); };
  }, [load]);
  useEffect(() => { storeWorks(works); }, [works]);

  async function commit(update: (current: Work[]) => Work[], fail: boolean): Promise<RequestResult> {
    if (reading.current || writing.current) return 'cancelled';
    const controller = new AbortController();
    writing.current = controller;
    setPending(true);
    try {
      if (!await waitForRequest(controller.signal, 650)) return 'cancelled';
      if (fail) return 'failure';
      setWorks(update);
      return 'success';
    } finally {
      if (writing.current === controller) { writing.current = null; setPending(false); }
    }
  }

  return { works, phase, pending, load, commit };
}
