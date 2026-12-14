import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Icon from '../components/common/Icon';
import PageTransition from '../components/common/PageTransition';
import Reveal from '../components/common/Reveal';
import SectionHeading from '../components/common/SectionHeading';
import Tag from '../components/common/Tag';
import RatingDots from '../components/skills/RatingDots';
import SkillCategoryCard from '../components/skills/SkillCategoryCard';
import { currentlyLearning, languages, skillCategories, softSkills } from '../data/skills';
import '../components/skills/Skills.css';

const ALL = 'all';
const VIEWS = [
  { id: 'bars', label: 'Thanh %', icon: 'layers' },
  { id: 'stars', label: 'Đánh giá', icon: 'award' },
];

export default function Skills() {
  const [category, setCategory] = useState(ALL);
  const [view, setView] = useState('bars');
  const visible = category === ALL ? skillCategories : skillCategories.filter((c) => c.id === category);

  return (
    <PageTransition variant="zoom" title="Kỹ năng">
      <div className="container">
        <SectionHeading as="h1" eyebrow="Skills" title="Kỹ năng & Năng lực" description="Kỹ năng chuyên môn được phân loại theo nhóm, kèm mức độ thành thạo tự đánh giá." />

        <section aria-labelledby="tech-title">
          <h2 id="tech-title" className="visually-hidden">
            Kỹ năng chuyên môn
          </h2>
          <div className="skills-toolbar">
            <div className="skills-filter" role="group" aria-label="Lọc theo nhóm kỹ năng">
              <Tag active={category === ALL} onClick={() => setCategory(ALL)}>
                Tất cả
              </Tag>
              {skillCategories.map((c) => (
                <Tag key={c.id} active={category === c.id} onClick={() => setCategory(c.id)} count={c.skills.length}>
                  {c.name}
                </Tag>
              ))}
            </div>
            <div className="segmented" role="group" aria-label="Kiểu hiển thị">
              {VIEWS.map((v) => (
                <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => setView(v.id)}>
                  <Icon name={v.icon} size={16} /> {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="skills-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((c) => (
                <SkillCategoryCard key={`${c.id}-${view}`} category={c} view={view} />
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className="section" aria-labelledby="soft-title">
          <SectionHeading id="soft-title" eyebrow="Soft skills" title="Kỹ năng mềm" />
          <ul className="soft-grid">
            {softSkills.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.07} className="soft-card card">
                <span className="soft-card__icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        <section aria-labelledby="lang-title">
          <SectionHeading id="lang-title" eyebrow="Languages" title="Ngoại ngữ" />
          <div className="lang-grid">
            {languages.map((lang, i) => (
              <Reveal as="article" key={lang.id} delay={i * 0.1} className="lang-card card">
                <h3>
                  <Icon name="globe" /> {lang.name}
                </h3>
                <p>{lang.summary}</p>
                <ul className="lang-card__abilities">
                  {lang.abilities.map((a) => (
                    <li key={a.name}>
                      <span>{a.name}</span>
                      <RatingDots value={a.rating} label={`${lang.name} — ${a.name}`} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {currentlyLearning.length > 0 && (
        <section className="section" aria-labelledby="learning-title">
          <SectionHeading id="learning-title" eyebrow="Now learning" title="Đang tìm hiểu" />
          <ul className="learning-list">
            {currentlyLearning.map((item) => (
              <li key={item}>
                <Tag>{item}</Tag>
              </li>
            ))}
          </ul>
        </section>
        )}
      </div>
    </PageTransition>
  );
}
