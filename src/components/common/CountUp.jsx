import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

/** Số tăng dần khi cuộn tới. Ghi trực tiếp vào DOM để không re-render mỗi frame. */
export default function CountUp({ value, decimals = 0, duration = 1.6, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView || !ref.current) return undefined;
    const node = ref.current;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        node.textContent = `${latest.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, duration, suffix]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      {`${(0).toFixed(decimals)}${suffix}`}
    </span>
  );
}
