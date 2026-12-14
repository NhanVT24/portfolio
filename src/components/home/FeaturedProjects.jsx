import { projects } from '../../data/projects';
import { ROUTES } from '../../constants/routes';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from '../projects/ProjectCard';

const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function FeaturedProjects() {
  return (
    <section className="section container" aria-labelledby="featured-title">
      <SectionHeading id="featured-title" eyebrow="Dự án nổi bật" title="Một vài thứ mình đã xây dựng" description="Chọn lọc những dự án thể hiện rõ nhất kỹ năng frontend của mình." />
      <div className="grid-auto">
        {featured.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
      <div className="section-cta">
        <Button to={ROUTES.PROJECTS} variant="outline" iconRight="arrowRight">
          Xem tất cả {projects.length} dự án
        </Button>
      </div>
    </section>
  );
}
