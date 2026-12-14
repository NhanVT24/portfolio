import Reveal from './Reveal';
import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, description, as: Tag = 'h2', align = 'left', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <Tag id={id} className="section-heading__title">
        {title}
      </Tag>
      {description && <p className="section-heading__desc">{description}</p>}
    </Reveal>
  );
}
