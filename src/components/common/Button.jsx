import { Link } from 'react-router-dom';
import Icon from './Icon';
import './Button.css';

/**
 * Nút đa năng: render <Link> (route nội bộ), <a> (link ngoài) hoặc <button>.
 * Variants: primary | outline | ghost. Sizes: md | sm | lg.
 */
export default function Button({
  ref,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  className = '',
  children,
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, loading && 'is-loading', className].filter(Boolean).join(' ');
  const content = (
    <>
      {loading ? <span className="btn__spinner" aria-hidden="true" /> : icon && <Icon name={icon} size={18} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={18} className="btn__icon-right" />}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    const isExternal = /^https?:/.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type="button" className={classes} aria-busy={loading || undefined} {...rest}>
      {content}
    </button>
  );
}
