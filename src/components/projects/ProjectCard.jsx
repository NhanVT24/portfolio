import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectPath } from '../../constants/routes';
import Icon from '../common/Icon';
import Tag from '../common/Tag';
import ProjectLinks from './ProjectLinks';
import './Projects.css';

const MAX_VISIBLE_TAGS = 4;

export default function ProjectCard({ project, index = 0, highlight = '' }) {
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS);
  const hiddenCount = project.tags.length - visibleTags.length;

  return (
    <motion.article
      layout
      className="project-card card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      aria-labelledby={`project-${project.id}-title`}
    >
      <Link to={projectPath(project.slug)} className="project-card__media" tabIndex={-1} aria-hidden="true">
        <img src={project.thumbnail} alt="" loading="lazy" decoding="async" width="640" height="400" />
        <span className="project-card__badge">{project.category}</span>
      </Link>

      <div className="project-card__body">
        <p className="project-card__meta">
          <Icon name="calendar" size={14} /> {project.year} · {project.role}
        </p>
        <h3 id={`project-${project.id}-title`} className="project-card__title">
          <Link to={projectPath(project.slug)}>
            <HighlightText text={project.title} query={highlight} />
          </Link>
        </h3>
        <p className="project-card__summary">{project.summary}</p>

        <ul className="project-card__tags" aria-label="Công nghệ sử dụng">
          {visibleTags.map((tag) => (
            <li key={tag}>
              <Tag size="sm">{tag}</Tag>
            </li>
          ))}
          {hiddenCount > 0 && (
            <li>
              <Tag size="sm">+{hiddenCount}</Tag>
            </li>
          )}
        </ul>

        <div className="project-card__footer">
          <ProjectLinks project={project} />
          <Link to={projectPath(project.slug)} className="project-card__more" aria-label={`Chi tiết dự án ${project.title}`}>
            <Icon name="arrowRight" size={18} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/** Tô sáng từ khóa tìm kiếm trong tiêu đề. */
function HighlightText({ text, query }) {
  const q = query.trim();
  if (!q) return text;
  const index = text.toLowerCase().indexOf(q.toLowerCase());
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + q.length)}</mark>
      {text.slice(index + q.length)}
    </>
  );
}
