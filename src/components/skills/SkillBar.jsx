import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { getSkillLevelLabel } from '../../utils/skillLevel';

/** Thanh tiến độ kỹ năng — chạy animation khi cuộn tới, có role="progressbar" cho screen reader. */
export default function SkillBar({ name, level, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const label = getSkillLevelLabel(level);

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">
          {label} · {level}%
        </span>
      </div>
      <div className="skill-bar__track" role="progressbar" aria-label={name} aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-valuetext={`${level}% — ${label}`}>
        <motion.div
          className="skill-bar__fill"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? level / 100 : 0 }}
          transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
