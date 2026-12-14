import { SHOW_MISSING_DEMO } from '../../constants/config';
import Button from '../common/Button';
import Tooltip from '../common/Tooltip';

/** Nút link bị vô hiệu hóa kèm tooltip giải thích (vẫn focus được bằng bàn phím). */
function DisabledLink({ note, icon, size, children }) {
  return (
    <Tooltip content={note} focusable>
      <Button size={size} variant="outline" icon={icon} disabled aria-disabled="true" tabIndex={-1}>
        {children}
      </Button>
    </Tooltip>
  );
}

/**
 * Link GitHub + Demo. Thiếu GitHub → nút disabled kèm tooltip.
 * Thiếu demo → ẩn nút (hoặc hiện disabled nếu bật SHOW_MISSING_DEMO).
 */
export default function ProjectLinks({ project, size = 'sm' }) {
  return (
    <div className="project-links">
      {project.github ? (
        <Button href={project.github} variant="outline" size={size} icon="github" aria-label={`Mã nguồn ${project.title} trên GitHub (mở tab mới)`}>
          GitHub
        </Button>
      ) : (
        <DisabledLink note={project.githubNote ?? 'Mã nguồn riêng tư'} icon="github" size={size}>
          GitHub
        </DisabledLink>
      )}
      {project.demo && (
        <Button href={project.demo} size={size} icon="external" aria-label={`Xem demo ${project.title} (mở tab mới)`}>
          Live demo
        </Button>
      )}
      {!project.demo && SHOW_MISSING_DEMO && (
        <DisabledLink note="Chưa triển khai" icon="external" size={size}>
          Live demo
        </DisabledLink>
      )}
    </div>
  );
}
