import { motion } from 'framer-motion';
import Icon from '../common/Icon';
import SkillBar from './SkillBar';

export default function SkillCategoryCard({ category, view }) {
  return (
    <motion.article
      layout
      className="skill-category card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      aria-labelledby={`skill-cat-${category.id}`}
    >
      <header className="skill-category__header">
        <span className="skill-category__icon">
          <Icon name={category.icon} />
        </span>
        <h3 id={`skill-cat-${category.id}`}>{category.name}</h3>
        <span className="skill-category__count">{category.skills.length} kỹ năng</span>
      </header>

      {view === 'bars' ? (
        <div className="skill-category__bars">
          {category.skills.map((skill, i) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.08} />
          ))}
        </div>
      ) : (
        <ul className="skill-category__chips">
          {category.skills.map((skill) => (
            <li key={skill.name} className="skill-chip">
              <span>{skill.name}</span>
              <StarRating value={Math.round(skill.level / 20)} label={skill.name} />
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}

function StarRating({ value, label }) {
  return (
    <span className="star-rating" role="img" aria-label={`${label}: ${value}/5 sao`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < value ? 'is-on' : ''} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
