import { useEffect } from 'react';
import { profile } from '../data/profile';

/** Cập nhật <title> theo từng trang (tốt cho SEO & lịch sử trình duyệt). */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.fullName}` : `${profile.fullName} — ${profile.role}`;
  }, [title]);
}
