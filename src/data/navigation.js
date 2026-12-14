import { ROUTES } from '../constants/routes';

/**
 * Menu điều hướng. `transition` là tên hiệu ứng chuyển trang (xem constants/transitions.js).
 * Thứ tự trong mảng quyết định hướng trượt (tiến/lùi).
 */
export const navItems = [
  { path: ROUTES.HOME, label: 'Trang chủ', icon: 'home', transition: 'fadeUp' },
  { path: ROUTES.RESUME, label: 'Hồ sơ', icon: 'file', transition: 'slide' },
  { path: ROUTES.SKILLS, label: 'Kỹ năng', icon: 'layers', transition: 'zoom' },
  { path: ROUTES.PROJECTS, label: 'Dự án', icon: 'grid', transition: 'slide' },
  { path: ROUTES.CONTACT, label: 'Liên hệ', icon: 'mail', transition: 'flip' },
];
