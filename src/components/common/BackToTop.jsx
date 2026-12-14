import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { SCROLL_TOP_THRESHOLD } from '../../constants/config';
import { useScrollThreshold } from '../../hooks/useScrollThreshold';
import Icon from './Icon';
import './BackToTop.css';

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Nút "Lên đầu trang" kèm vòng tròn thể hiện % đã cuộn. */
export default function BackToTop() {
  const visible = useScrollThreshold(SCROLL_TOP_THRESHOLD);
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Cuộn lên đầu trang"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
        >
          <svg className="back-to-top__ring" viewBox="0 0 50 50" aria-hidden="true">
            <circle cx="25" cy="25" r={RADIUS} className="back-to-top__track" />
            <motion.circle
              cx="25"
              cy="25"
              r={RADIUS}
              className="back-to-top__progress"
              style={{ pathLength }}
              strokeDasharray={CIRCUMFERENCE}
            />
          </svg>
          <Icon name="arrowUp" size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
