import { motion } from 'framer-motion';

/** Hiệu ứng xuất hiện khi cuộn tới (scroll reveal) — chỉ chạy 1 lần. */
export default function Reveal({ as = 'div', children, delay = 0, y = 24, className, ...rest }) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
