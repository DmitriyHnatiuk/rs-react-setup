import { useCallback } from 'react';

export function useLocalStorage<T>(key: string) {
  const readValue = useCallback(
    (fallback: T): T => {
      try {
        const data = localStorage.getItem(key);
        return data === null ? fallback : (JSON.parse(data) as T);
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return fallback;
      }
    },
    [key],
  );

  const writeValue = useCallback(
    (value: T) => {
      try {
        if (value === null || (Array.isArray(value) && value.length === 0)) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, JSON.stringify(value));
        }
      } catch (error) {
        console.warn(`Error writing to localStorage key "${key}":`, error);
      }
    },
    [key],
  );

  return { readValue, writeValue };
}
