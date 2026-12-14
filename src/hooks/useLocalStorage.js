import { useCallback, useState } from 'react';

const read = (key, initialValue) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    /* localStorage bị chặn hoặc JSON hỏng → dùng giá trị mặc định */
  }
  return typeof initialValue === 'function' ? initialValue() : initialValue;
};

/** useState đồng bộ với localStorage. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => read(key, initialValue));

  const setStoredValue = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === 'function' ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* bỏ qua khi hết quota / private mode */
        }
        return resolved;
      });
    },
    [key],
  );

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }, [key]);

  return [value, setStoredValue, remove];
}
