import { useSyncExternalStore } from 'react';

const subscribe = (callback) => {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
};

/** true khi trang đã cuộn quá `threshold` px. */
export function useScrollThreshold(threshold) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  );
}
