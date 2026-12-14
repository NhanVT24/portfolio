import { useEffect, useState } from 'react';

/** Trả về giá trị chỉ cập nhật sau khi `value` ngừng thay đổi `delay` ms. */
export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
