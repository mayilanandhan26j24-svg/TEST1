import { useCallback, useState } from 'react';
import { readStorage, removeStorage, writeStorage } from '@/utils/storage';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() =>
    readStorage<T>(key, initialValue),
  );

  const setValue = useCallback(
    (value: T | ((previous: T) => T)) => {
      setStoredValue((previous) => {
        const next = value instanceof Function ? value(previous) : value;
        writeStorage(key, next);
        return next;
      });
    },
    [key],
  );

  const reset = useCallback(() => {
    removeStorage(key);
    setStoredValue(initialValue);
  }, [initialValue, key]);

  return [storedValue, setValue, reset] as const;
}
