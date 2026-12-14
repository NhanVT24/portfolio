import './Tag.css';

/** Chip hiển thị công nghệ; nếu có onClick thì render dạng toggle button. */
export default function Tag({ children, active = false, onClick, count, size = 'md' }) {
  if (!onClick) return <span className={`tag tag--${size}`}>{children}</span>;
  return (
    <button type="button" className={`tag tag--${size} tag--interactive ${active ? 'is-active' : ''}`} aria-pressed={active} onClick={onClick}>
      {children}
      {count !== undefined && <span className="tag__count">{count}</span>}
    </button>
  );
}
