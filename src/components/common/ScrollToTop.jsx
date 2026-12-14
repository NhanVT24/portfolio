import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { scrollToTop } from '../../utils/scroll';

/**
 * ScrollToTop component — đảm bảo mỗi lần đổi route trang mới luôn bắt đầu từ đầu.
 * - Khi có animation: AnimatedRoutes gọi scrollToTop trong onExitComplete (tránh giật trang cũ).
 * - Component này xử lý lần tải đầu và khi người dùng bật "giảm chuyển động" (không có exit animation).
 * - Tắt khôi phục cuộn mặc định của trình duyệt để hành vi nhất quán.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || navigationType === 'POP') scrollToTop();
  }, [pathname, navigationType]);

  return null;
}
