import { skillCategories } from '../../data/skills';

const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

/** Dải chữ chạy vô hạn các công nghệ (thuần CSS, dừng khi hover). */
export default function SkillsMarquee() {
  return (
    <section className="marquee" aria-label="Công nghệ mình sử dụng">
      <ul className="visually-hidden">
        {allSkills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="marquee__track" aria-hidden="true">
        {[...allSkills, ...allSkills].map((skill, i) => (
          <span key={`${skill}-${i}`} className="marquee__item">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
