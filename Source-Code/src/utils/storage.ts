const STORAGE_SYNC_EVENT = 'fixora:storage-sync';

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function isStorageAvailable(): boolean {
  if (!isBrowser()) return false;
  try {
    const probeKey = '__fixora_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

export function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(
      new CustomEvent(STORAGE_SYNC_EVENT, { detail: { key } }),
    );
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
    window.dispatchEvent(
      new CustomEvent(STORAGE_SYNC_EVENT, { detail: { key } }),
    );
  } catch {
    // Ignore storage removal errors in restricted browsing contexts.
  }
}

export function subscribeStorageKey(key: string, listener: () => void): () => void {
  if (!isBrowser()) return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) {
      listener();
    }
  };

  const handleCustomSync = (event: Event) => {
    const customEvent = event as CustomEvent<{ key?: string }>;
    if (customEvent.detail?.key === key) {
      listener();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(STORAGE_SYNC_EVENT, handleCustomSync);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(STORAGE_SYNC_EVENT, handleCustomSync);
  };
}
