import Icon from './Icon';

export default function EmptyState({ icon = 'search', title, description, action }) {
  return (
    <div className="empty-state card">
      <span className="empty-state__icon">
        <Icon name={icon} size={28} />
      </span>
      <h3>{title}</h3>
      {description && <p className="muted">{description}</p>}
      {action}
    </div>
  );
}
