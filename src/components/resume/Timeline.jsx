import Reveal from '../common/Reveal';
import Icon from '../common/Icon';

/**
 * Timeline dùng chung cho Học vấn / Kinh nghiệm / Hoạt động.
 * Mỗi item: { id, title, subtitle, start, end, meta?, bullets? }
 */
export default function Timeline({ items, icon }) {
  return (
    <ol className="timeline">
      {items.map((item, i) => (
        <Reveal as="li" key={item.id} className="timeline__item" delay={i * 0.08}>
          <span className="timeline__dot" aria-hidden="true">
            <Icon name={icon} size={16} />
          </span>
          <article className="timeline__card card">
            <header className="timeline__header">
              <div>
                <h4 className="timeline__title">{item.title}</h4>
                <p className="timeline__subtitle">{item.subtitle}</p>
              </div>
              <p className="timeline__time">
                <Icon name="calendar" size={14} />
                <time>{item.start}</time> – <time>{item.end}</time>
              </p>
            </header>
            {item.meta && <p className="timeline__meta">{item.meta}</p>}
            {item.bullets?.length > 0 && (
              <ul className="timeline__bullets">
                {item.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </article>
        </Reveal>
      ))}
    </ol>
  );
}
