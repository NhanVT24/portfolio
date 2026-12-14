import { useEffect } from 'react';
import { prefetchAllPages } from '../routes/lazyPages';

/** Tải trước các trang (lazy chunks) khi trình duyệt rảnh → chuyển trang mượt hơn. */
export function usePrefetchPages() {
  useEffect(() => {
    const run = () => prefetchAllPages();
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(run, 2000);
    return () => clearTimeout(timer);
  }, []);
}
