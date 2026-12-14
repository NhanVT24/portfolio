import { motion } from 'framer-motion';
import { pageTransitions } from '../../constants/transitions';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

/**
 * Bọc mỗi trang. Kết hợp với <AnimatePresence> ở AnimatedRoutes để tạo route transition.
 * `variant`: fadeUp | slide | zoom | flip | reveal | glitch
 */
export default function PageTransition({ variant = 'fadeUp', title, className = '', children }) {
  useDocumentTitle(title);
  const v = pageTransitions[variant] ?? pageTransitions.fadeUp;

  return (
    <motion.div
      className={`page ${className}`}
      variants={v}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}
