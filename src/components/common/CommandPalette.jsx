import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { projectPath, ROUTES } from '../../constants/routes';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import { useTheme } from '../../hooks/useTheme';
import { normalizeText } from '../../utils/projects';
import Icon from './Icon';
import './CommandPalette.css';

/**
 * Bảng lệnh nhanh (Ctrl/⌘ + K): tìm & nhảy tới trang, dự án, hoặc chạy hành động.
 * Điều khiển hoàn toàn bằng bàn phím: ↑/↓ chọn, Enter chạy, Esc đóng.
 */
export default function CommandPalette({ open, onClose }) {
  return <AnimatePresence>{open && <PaletteDialog onClose={onClose} />}</AnimatePresence>;
}

function PaletteDialog({ onClose }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const copy = useCopyToClipboard();
  const dialogRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useLockBodyScroll(true);
  useFocusTrap(dialogRef, true, onClose);

  const commands = useMemo(
    () => [
      ...navItems.map((item) => ({
        id: `nav-${item.path}`,
        group: 'Trang',
        label: item.label,
        icon: item.icon,
        run: () => navigate(item.path),
      })),
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        group: 'Dự án',
        label: p.title,
        icon: 'grid',
        run: () => navigate(projectPath(p.slug)),
      })),
      {
        id: 'theme',
        group: 'Hành động',
        label: theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối',
        icon: theme === 'dark' ? 'sun' : 'moon',
        run: toggleTheme,
      },
      { id: 'copy-email', group: 'Hành động', label: 'Sao chép email', icon: 'copy', run: () => copy(profile.personal.email, 'Email') },
      {
        id: 'print',
        group: 'Hành động',
        label: 'In / Lưu CV dạng PDF',
        icon: 'printer',
        run: () => (pathname === ROUTES.RESUME ? window.print() : navigate(`${ROUTES.RESUME}?print=1`)),
      },
      ...profile.socials.map((s) => ({
        id: `social-${s.id}`,
        group: 'Liên kết',
        label: `Mở ${s.label}`,
        icon: s.icon,
        run: () => (s.href.startsWith('http') ? window.open(s.href, '_blank', 'noopener,noreferrer') : window.location.assign(s.href)),
      })),
    ],
    [navigate, pathname, theme, toggleTheme, copy],
  );

  const results = useMemo(() => {
    const q = normalizeText(query);
    return q ? commands.filter((c) => normalizeText(`${c.label} ${c.group}`).includes(q)) : commands;
  }, [commands, query]);

  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  const execute = (command) => {
    onClose();
    command.run();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length === 0) return;
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const next = (safeIndex + delta + results.length) % results.length;
      setActiveIndex(next);
      dialogRef.current?.querySelector(`[data-index="${next}"]`)?.scrollIntoView({ block: 'nearest' });
    } else if (event.key === 'Enter' && results[safeIndex]) {
      event.preventDefault();
      execute(results[safeIndex]);
    }
  };

  let lastGroup = null;

  return (
    <motion.div className="palette-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
      <motion.div
        ref={dialogRef}
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Bảng lệnh nhanh"
        initial={{ opacity: 0, y: -20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.97 }}
        transition={{ duration: 0.18 }}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="palette__search">
          <Icon name="search" />
          <input
            data-autofocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[safeIndex] ? `cmd-${results[safeIndex].id}` : undefined}
            aria-label="Tìm trang, dự án hoặc hành động"
            placeholder="Tìm trang, dự án, hành động…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <kbd>Esc</kbd>
        </div>

        <ul id="palette-list" className="palette__list" role="listbox" aria-label="Kết quả">
          {results.length === 0 && <li className="palette__empty">Không tìm thấy kết quả cho “{query}”.</li>}
          {results.map((cmd, i) => {
            const showGroup = cmd.group !== lastGroup;
            lastGroup = cmd.group;
            return (
              <li key={cmd.id} role="presentation">
                {showGroup && <p className="palette__group" aria-hidden="true">{cmd.group}</p>}
                <div
                  id={`cmd-${cmd.id}`}
                  role="option"
                  aria-selected={i === safeIndex}
                  data-index={i}
                  className={`palette__item ${i === safeIndex ? 'is-active' : ''}`}
                  onMouseMove={() => setActiveIndex(i)}
                  onClick={() => execute(cmd)}
                >
                  <Icon name={cmd.icon} size={18} />
                  <span>{cmd.label}</span>
                  <Icon name="arrowRight" size={16} className="palette__arrow" />
                </div>
              </li>
            );
          })}
        </ul>

        <footer className="palette__footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> di chuyển</span>
          <span><kbd>Enter</kbd> chọn</span>
          <span><kbd>Esc</kbd> đóng</span>
        </footer>
      </motion.div>
    </motion.div>
  );
}
