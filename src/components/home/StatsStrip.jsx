import { profile } from '../../data/profile';
import CountUp from '../common/CountUp';
import Reveal from '../common/Reveal';
import './HomeSections.css';

export default function StatsStrip() {
  return (
    <section className="container stats" aria-label="Số liệu nổi bật">
      <ul className="stats__list">
        {profile.stats.map((stat, i) => (
          <Reveal as="li" key={stat.id} delay={i * 0.08} className="stats__item card">
            <p className="stats__value text-gradient">
              <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </p>
            <p className="stats__label">{stat.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
