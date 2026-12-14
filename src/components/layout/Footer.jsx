import { Link } from 'react-router-dom';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import Icon from '../common/Icon';
import SocialLinks from '../common/SocialLinks';
import './Footer.css';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <section aria-labelledby="footer-about">
          <h2 id="footer-about" className="site-footer__title">
            {profile.fullName}
          </h2>
          <p className="muted">{profile.role}. {profile.availability}.</p>
          <SocialLinks size="sm" />
        </section>

        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="site-footer__title">Điều hướng</h2>
          <ul className="site-footer__links">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="site-footer__title">Liên hệ</h2>
          <address className="site-footer__contact">
            <a href={`mailto:${profile.personal.email}`}>
              <Icon name="mail" size={16} /> {profile.personal.email}
            </a>
            <a href={`tel:${profile.personal.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" size={16} /> {profile.personal.phone}
            </a>
            <span>
              <Icon name="pin" size={16} /> {profile.personal.location}
            </span>
          </address>
        </section>
      </div>

      <div className="container site-footer__bottom">
        <p>© {YEAR} {profile.fullName}. Thiết kế & phát triển bằng React + Vite.</p>
        <p className="muted">Mẹo: nhấn <kbd>Ctrl</kbd> + <kbd>K</kbd> để điều hướng nhanh.</p>
      </div>
    </footer>
  );
}
