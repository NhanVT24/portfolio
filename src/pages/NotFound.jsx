import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import PageTransition from '../components/common/PageTransition';
import { ROUTES } from '../constants/routes';
import { navItems } from '../data/navigation';
import './NotFound.css';

export default function NotFound({ message }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <PageTransition variant="glitch" title="404 — Không tìm thấy trang" className="not-found">
      <section className="container not-found__inner" aria-labelledby="nf-title">
        <p className="not-found__code" aria-hidden="true" data-text="404">
          404
        </p>
        <h1 id="nf-title">Ối! Trang này không tồn tại</h1>
        <p className="muted">
          {message ?? (
            <>
              Đường dẫn <code>{pathname}</code> không có trên website. Có thể bạn gõ nhầm hoặc trang đã được di chuyển.
            </>
          )}
        </p>
        <div className="not-found__actions">
          <Button to={ROUTES.HOME} icon="home">
            Về trang chủ
          </Button>
          <Button variant="outline" icon="arrowLeft" onClick={() => navigate(-1)}>
            Quay lại
          </Button>
        </div>
        <nav aria-label="Gợi ý trang">
          <p className="muted not-found__suggest">Hoặc thử các trang:</p>
          <ul className="not-found__links">
            {navItems.map((item) => (
              <li key={item.path}>
                <Button to={item.path} variant="ghost" size="sm" icon={item.icon}>
                  {item.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </PageTransition>
  );
}
