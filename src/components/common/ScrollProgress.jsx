import { motion, useScroll, useSpring } from 'framer-motion';

/** Thanh tiến trình đọc trang ở đỉnh màn hình. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
