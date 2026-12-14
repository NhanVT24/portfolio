import { profile } from '../../data/profile';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import Icon from '../common/Icon';

const { personal } = profile;

const INFO_ITEMS = [
  { id: 'birthday', icon: 'calendar', label: 'Ngày sinh', value: personal.birthday },
  { id: 'gender', icon: 'user', label: 'Giới tính', value: personal.gender },
  { id: 'location', icon: 'pin', label: 'Địa chỉ', value: personal.location },
  { id: 'email', icon: 'mail', label: 'Email', value: personal.email, href: `mailto:${personal.email}`, copyable: true },
  { id: 'phone', icon: 'phone', label: 'Số điện thoại', value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}`, copyable: true },
];

export default function PersonalInfo() {
  const copy = useCopyToClipboard();

  return (
    <dl className="info-grid">
      {INFO_ITEMS.map((item) => (
        <div key={item.id} className="info-grid__item">
          <span className="info-grid__icon">
            <Icon name={item.icon} size={18} />
          </span>
          <div className="info-grid__text">
            <dt>{item.label}</dt>
            <dd>{item.href ? <a href={item.href}>{item.value}</a> : item.value}</dd>
          </div>
          {item.copyable && (
            <button type="button" className="copy-btn no-print" onClick={() => copy(item.value, item.label)} aria-label={`Sao chép ${item.label.toLowerCase()}`} title="Sao chép">
              <Icon name="copy" size={16} />
            </button>
          )}
        </div>
      ))}
    </dl>
  );
}
