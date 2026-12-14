import { useId, useRef } from 'react';
import { motion } from 'framer-motion';
import Icon from './Icon';
import './Tabs.css';

/**
 * Tabs truy cập được bằng bàn phím theo chuẩn WAI-ARIA:
 * ←/→ chuyển tab, Home/End nhảy về đầu/cuối, Enter/Space kích hoạt.
 * Mọi panel đều được render (ẩn bằng `hidden`) để bản in / SEO vẫn đầy đủ nội dung.
 */
export default function Tabs({ tabs, activeId, onChange, label }) {
  const baseId = useId();
  const tabRefs = useRef([]);
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeId));

  const focusTab = (index) => {
    const next = (index + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event) => {
    const keyMap = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (event.key in keyMap) {
      event.preventDefault();
      focusTab(keyMap[event.key]);
    }
  };

  return (
    <div className="tabs">
      <div className="tabs__list no-print" role="tablist" aria-label={label} onKeyDown={handleKeyDown}>
        {tabs.map((tab, i) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              className={`tabs__tab ${selected ? 'is-active' : ''}`}
              onClick={() => onChange(tab.id)}
            >
              {selected && (
                <motion.span layoutId={`${baseId}-indicator`} className="tabs__indicator" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              {tab.icon && <Icon name={tab.icon} size={18} />}
              <span>{tab.label}</span>
              {tab.count !== undefined && <span className="tabs__count">{tab.count}</span>}
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const selected = tab.id === activeId;
        return (
          <section
            key={tab.id}
            role="tabpanel"
            id={`${baseId}-panel-${tab.id}`}
            aria-labelledby={`${baseId}-tab-${tab.id}`}
            hidden={!selected}
            tabIndex={0}
            className="tabs__panel"
          >
            <h3 className="print-only tabs__print-title">{tab.label}</h3>
            {selected ? (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {tab.content}
              </motion.div>
            ) : (
              <div className="print-only">{tab.content}</div>
            )}
          </section>
        );
      })}
    </div>
  );
}
