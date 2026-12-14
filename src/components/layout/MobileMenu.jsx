import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { navItems } from '../../data/navigation';
import { ROUTES } from '../../constants/routes';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import Icon from '../common/Icon';
import SocialLinks from '../common/SocialLinks';

const panel = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { type: 'spring', stiffness: 320, damping: 34, staggerChildren: 0.05, delayChildren: 0.1 } },
  exit: { x: '100%', transition: { duration: 0.25, ease: [0.64, 0, 0.78, 0] } },
};

const item = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
};

/**
 * Menu mobile dạng drawer (render qua portal để không bị ảnh hưởng bởi backdrop-filter của header): khóa cuộn trang, giữ focus bên trong (focus trap),
 * đóng bằng Esc / click nền / chọn link, trả focus về nút hamburger.
 */
export default function MobileMenu({ open, onClose }) {
  const ref = useRef(null);
  useLockBodyScroll(open);
  useFocusTrap(ref, open, onClose);

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="mobile-menu__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={ref}
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng"
            variants={panel}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <button type="button" className="icon-btn mobile-menu__close" onClick={onClose} aria-label="Đóng menu">
              <Icon name="close" />
            </button>
            <nav aria-label="Điều hướng di động">
              <ul className="mobile-menu__list">
                {navItems.map((nav, i) => (
                  <motion.li key={nav.path} variants={item}>
                    <NavLink
                      to={nav.path}
                      end={nav.path === ROUTES.HOME}
                      className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
                      onClick={onClose}
                      data-autofocus={i === 0 ? true : undefined}
                    >
                      <Icon name={nav.icon} />
                      <span>{nav.label}</span>
                      <span className="mobile-menu__index">0{i + 1}</span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div variants={item} className="mobile-menu__footer">
              <SocialLinks />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
