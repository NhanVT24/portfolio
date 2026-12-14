/**
 * Các hiệu ứng chuyển trang (route transitions) dùng với Framer Motion.
 * Mỗi variant nhận `custom = direction` (1: tiến, -1: lùi) để đổi hướng chuyển động.
 */
const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_IN = [0.64, 0, 0.78, 0];

export const pageTransitions = {
  /** Mờ dần + trượt lên + blur nhẹ */
  fadeUp: {
    initial: { opacity: 0, y: 32, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE_OUT } },
    exit: { opacity: 0, y: -24, filter: 'blur(6px)', transition: { duration: 0.3, ease: EASE_IN } },
  },
  /** Trượt ngang theo hướng điều hướng */
  slide: {
    initial: (dir = 1) => ({ opacity: 0, x: dir * 80 }),
    animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE_OUT } },
    exit: (dir = 1) => ({ opacity: 0, x: dir * -80, transition: { duration: 0.3, ease: EASE_IN } }),
  },
  /** Phóng to từ giữa */
  zoom: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE_OUT } },
    exit: { opacity: 0, scale: 1.04, transition: { duration: 0.25, ease: EASE_IN } },
  },
  /** Lật 3D theo trục X */
  flip: {
    initial: { opacity: 0, rotateX: -12, y: 40, transformPerspective: 1200 },
    animate: { opacity: 1, rotateX: 0, y: 0, transformPerspective: 1200, transition: { duration: 0.55, ease: EASE_OUT } },
    exit: { opacity: 0, rotateX: 10, y: -20, transformPerspective: 1200, transition: { duration: 0.3, ease: EASE_IN } },
  },
  /** Mở dần bằng clip-path (dùng cho trang chi tiết dự án) */
  reveal: {
    initial: { opacity: 0, clipPath: 'inset(8% 8% 92% 8% round 24px)' },
    animate: {
      opacity: 1,
      clipPath: 'inset(0% 0% 0% 0% round 0px)',
      transition: { duration: 0.6, ease: EASE_OUT },
    },
    exit: { opacity: 0, y: 20, transition: { duration: 0.25, ease: EASE_IN } },
  },
  /** Rung nhẹ cho trang 404 */
  glitch: {
    initial: { opacity: 0, x: -12, skewX: 8 },
    animate: {
      opacity: 1,
      x: [-12, 8, -4, 0],
      skewX: [8, -4, 2, 0],
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  },
};

/** Hiệu ứng con xuất hiện lần lượt (stagger) */
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};
