import { profile } from '../../data/profile';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import Icon from '../common/Icon';
import Reveal from '../common/Reveal';
import SocialLinks from '../common/SocialLinks';

const CHANNELS = [
  { id: 'email', icon: 'mail', label: 'Email', value: profile.personal.email, href: `mailto:${profile.personal.email}` },
  { id: 'phone', icon: 'phone', label: 'Điện thoại / Zalo', value: profile.personal.phone, href: `tel:${profile.personal.phone.replace(/\s/g, '')}` },
  { id: 'location', icon: 'pin', label: 'Khu vực', value: profile.personal.location },
];

export default function ContactChannels() {
  const copy = useCopyToClipboard();

  return (
    <aside className="contact-channels" aria-labelledby="channels-title">
      <h2 id="channels-title" className="contact-channels__title">
        Kênh liên lạc khác
      </h2>
      <ul className="contact-channels__list">
        {CHANNELS.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.08} className="channel card">
            <span className="channel__icon">
              <Icon name={c.icon} />
            </span>
            <div className="channel__text">
              <p className="channel__label">{c.label}</p>
              {c.href ? <a href={c.href}>{c.value}</a> : <p>{c.value}</p>}
            </div>
            {c.href && (
              <button type="button" className="copy-btn" onClick={() => copy(c.value, c.label)} aria-label={`Sao chép ${c.label}`}>
                <Icon name="copy" size={16} />
              </button>
            )}
          </Reveal>
        ))}
      </ul>
      <div className="channel card channel--social">
        <p className="channel__label">Mạng xã hội</p>
        <SocialLinks />
      </div>
      <p className="contact-channels__response">
        <Icon name="clock" size={16} /> {profile.availability}
      </p>
    </aside>
  );
}
