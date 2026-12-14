import { useCallback, useMemo, useState } from 'react';
import { CommandPaletteContext } from '../../context/contexts';
import { useHotkey } from '../../hooks/useHotkey';
import { usePrefetchPages } from '../../hooks/usePrefetchPages';
import BackToTop from '../common/BackToTop';
import CommandPalette from '../common/CommandPalette';
import ScrollProgress from '../common/ScrollProgress';
import ScrollToTop from '../common/ScrollToTop';
import BackgroundDecor from './BackgroundDecor';
import Footer from './Footer';
import Header from './Header';
import '../common/misc.css';
import './Layout.css';

export default function Layout({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);

  useHotkey('k', () => setPaletteOpen((o) => !o));
  usePrefetchPages();

  const paletteValue = useMemo(() => ({ openPalette }), [openPalette]);

  return (
    <CommandPaletteContext.Provider value={paletteValue}>
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Bỏ qua tới nội dung chính
        </a>
        <ScrollToTop />
        <ScrollProgress />
        <BackgroundDecor />
        <Header />
        <main id="main-content" className="app-main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BackToTop />
        <CommandPalette open={paletteOpen} onClose={closePalette} />
      </div>
    </CommandPaletteContext.Provider>
  );
}
