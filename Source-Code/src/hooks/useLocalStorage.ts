import { useCallback, useEffect, useRef, useState } from 'react';
import {
  readStorage,
  removeStorage,
  subscribeStorageKey,
  writeStorage,
} from '@/utils/storage';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const initialRef = useRef<T>(initialValue);
  const [storedValue, setStoredValue] = useState<T>(() =>
    readStorage<T>(key, initialValue),
  );

  // Sync changes across components in the same tab and across other browser tabs.
  useEffect(() => {
    return subscribeStorageKey(key, () => {
      setStoredValue(readStorage<T>(key, initialRef.current));
    });
  }, [key]);

  const setValue = useCallback(
    (value: T | ((previous: T) => T)) => {
      setStoredValue((previous) => {
        const current = readStorage<T>(key, previous);
        const next = value instanceof Function ? value(current) : value;
        writeStorage(key, next);
        return next;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    removeStorage(key);
    setStoredValue(initialRef.current);
  }, [key]);

  return [storedValue, setValue, reset] as const;
}
