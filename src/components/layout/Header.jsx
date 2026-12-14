import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { ROUTES } from '../../constants/routes';
import { useCommandPalette } from '../../hooks/useCommandPalette';
import { useScrollThreshold } from '../../hooks/useScrollThreshold';
import { prefetchPage } from '../../routes/lazyPages';
import Icon from '../common/Icon';
import ThemeToggle from '../common/ThemeToggle';
import MobileMenu from './MobileMenu';
import './Header.css';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollThreshold(12);
  const { openPalette } = useCommandPalette();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link to={ROUTES.HOME} className="brand" aria-label={`${profile.fullName} — về trang chủ`}>
          <span className="brand__logo" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand__name">{profile.shortName}</span>
        </Link>

        <nav className="main-nav" aria-label="Điều hướng chính">
          <ul className="main-nav__list">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === ROUTES.HOME}
                  className={({ isActive }) => `main-nav__link ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => prefetchPage(item.path)}
                  onFocus={() => prefetchPage(item.path)}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="main-nav__pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="main-nav__text">{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <button type="button" className="palette-trigger" onClick={openPalette} aria-label="Mở bảng lệnh nhanh" aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}>
            <Icon name="search" size={16} />
            <span className="palette-trigger__text">Tìm nhanh</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn hamburger"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className={`hamburger__bars ${menuOpen ? 'is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
