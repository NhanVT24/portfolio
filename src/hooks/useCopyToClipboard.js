import { useCallback } from 'react';
import { useToast } from './useToast';

export function useCopyToClipboard() {
  const { showToast } = useToast();

  return useCallback(
    async (text, label = 'Nội dung') => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Đã sao chép ${label.toLowerCase()}: ${text}`, 'success');
        return true;
      } catch {
        showToast('Trình duyệt không cho phép sao chép.', 'error');
        return false;
      }
    },
    [showToast],
  );
}
