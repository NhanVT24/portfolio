import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import Icon from './Icon';
import './SocialLinks.css';

export default function SocialLinks({ size = 'md' }) {
  return (
    <ul className={`social-links social-links--${size}`} aria-label="Mạng xã hội">
      {profile.socials.map((s) => (
        <li key={s.id}>
          <motion.a
            href={s.href}
            {...(s.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
            aria-label={s.href.startsWith('http') ? `${s.label} (mở tab mới)` : s.label}
            title={s.label}
            whileHover={{ y: -3, rotate: -6 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon name={s.icon} size={size === 'sm' ? 18 : 20} />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
