import { Link, useParams } from 'react-router-dom';
import Icon from '../components/common/Icon';
import PageTransition from '../components/common/PageTransition';
import Reveal from '../components/common/Reveal';
import Tag from '../components/common/Tag';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectLinks from '../components/projects/ProjectLinks';
import { ROUTES } from '../constants/routes';
import { projects } from '../data/projects';
import NotFound from './NotFound';
import '../components/projects/Projects.css';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <NotFound message={`Không tìm thấy dự án “${slug}”.`} />;

  const index = projects.indexOf(project);
  const related = projects
    .filter((p) => p.id !== project.id && p.tags.some((t) => project.tags.includes(t)))
    .slice(0, 2);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <PageTransition variant="reveal" title={project.title}>
      <article className="container project-detail">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li>
              <Link to={ROUTES.HOME}>Trang chủ</Link>
            </li>
            <li>
              <Link to={ROUTES.PROJECTS}>Dự án</Link>
            </li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <header className="project-detail__header">
          <p className="project-detail__meta">
            {project.category} · {project.year} · {project.role}
          </p>
          <h1>{project.title}</h1>
          <p className="project-detail__summary">{project.summary}</p>
          <ProjectLinks project={project} size="md" />
        </header>

        <Reveal className="project-detail__cover card">
          <img src={project.thumbnail} alt={`Ảnh chụp màn hình dự án ${project.title}`} width="1280" height="800" />
        </Reveal>

        <div className="project-detail__grid">
          <Reveal className="project-detail__section">
            <h2>Tổng quan</h2>
            <p>{project.description}</p>
            <h2>Thử thách & cách giải quyết</h2>
            <p>{project.challenges}</p>
          </Reveal>

          <Reveal as="aside" delay={0.1} className="project-detail__aside card">
            <h2>Tính năng chính</h2>
            <ul className="project-detail__features">
              {project.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={16} /> {f}
                </li>
              ))}
            </ul>
            <h2>Công nghệ</h2>
            <ul className="project-card__tags">
              {project.tags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <nav className="project-detail__pager" aria-label="Dự án trước / sau">
          {prev ? (
            <Link to={`${ROUTES.PROJECTS}/${prev.slug}`} className="pager-link card">
              <span className="muted"><Icon name="arrowLeft" size={16} /> Dự án trước</span>
              <strong>{prev.title}</strong>
            </Link>
          ) : <span />}
          {next && (
            <Link to={`${ROUTES.PROJECTS}/${next.slug}`} className="pager-link pager-link--next card">
              <span className="muted">Dự án tiếp <Icon name="arrowRight" size={16} /></span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>

        {related.length > 0 && (
          <section className="section" aria-labelledby="related-title">
            <h2 id="related-title" className="project-detail__related-title">Dự án liên quan</h2>
            <div className="grid-auto">
              {related.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </article>
    </PageTransition>
  );
}
