import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Button from '../components/common/Button';
import Icon from '../components/common/Icon';
import PageTransition from '../components/common/PageTransition';
import Reveal from '../components/common/Reveal';
import SectionHeading from '../components/common/SectionHeading';
import Tabs from '../components/common/Tabs';
import PersonalInfo from '../components/resume/PersonalInfo';
import Timeline from '../components/resume/Timeline';
import { ROUTES } from '../constants/routes';
import { profile } from '../data/profile';
import { activities, certificates, education, experience } from '../data/resume';
import '../components/resume/Resume.css';

/** Chuẩn hóa dữ liệu từng loại về cùng format để dùng chung <Timeline>. */
const educationItems = education.map((e) => ({
  id: e.id,
  title: e.school,
  subtitle: e.major,
  start: e.start,
  end: e.end,
  meta: `GPA: ${e.gpa}`,
  bullets: e.highlights,
}));

const experienceItems = experience.map((e) => ({
  id: e.id,
  title: e.position,
  subtitle: e.company,
  start: e.start,
  end: e.end,
  bullets: e.bullets,
}));

const activityItems = activities.map((a) => ({
  id: a.id,
  title: a.organization,
  subtitle: a.role,
  start: a.start,
  end: a.end,
  bullets: a.bullets,
}));

const ALL_TABS = [
  { id: 'education', label: 'Học vấn', icon: 'graduation', count: educationItems.length, content: <Timeline items={educationItems} icon="graduation" /> },
  { id: 'experience', label: 'Kinh nghiệm', icon: 'briefcase', count: experienceItems.length, content: <Timeline items={experienceItems} icon="briefcase" /> },
  { id: 'activities', label: 'Ngoại khóa', icon: 'heart', count: activityItems.length, content: <Timeline items={activityItems} icon="heart" /> },
  {
    id: 'certificates',
    label: 'Chứng chỉ',
    icon: 'award',
    count: certificates.length,
    content: (
      <ul className="cert-grid">
        {certificates.map((c, i) => (
          <Reveal as="li" key={c.id} delay={i * 0.06} className="cert-card card">
            <Icon name="award" />
            <div>
              <h4>{c.name}</h4>
              <p>
                {[c.issuer, c.year].filter(Boolean).join(' · ')}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    ),
  },
];

const TABS = ALL_TABS.filter((t) => t.count > 0);
const TAB_IDS = TABS.map((t) => t.id);

export default function Resume() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const activeTab = TAB_IDS.includes(tabParam) ? tabParam : TAB_IDS[0];
  const [printRequested] = useState(() => searchParams.get('print') === '1');

  const setActiveTab = (id) => setSearchParams((prev) => {
    const next = new URLSearchParams(prev);
    next.set('tab', id);
    return next;
  }, { replace: true });

  // "Tải CV" từ trang chủ → mở hộp thoại In / Lưu PDF sau khi animation chuyển trang xong.
  useEffect(() => {
    if (!printRequested) return undefined;
    const timer = setTimeout(() => {
      window.print();
      setSearchParams({}, { replace: true });
    }, 900);
    return () => clearTimeout(timer);
  }, [printRequested, setSearchParams]);

  return (
    <PageTransition variant="slide" title="Hồ sơ">
      <div className="container">
        <SectionHeading as="h1" eyebrow="Resume / CV" title="Hồ sơ chi tiết" description="Thông tin cá nhân, mục tiêu nghề nghiệp, học vấn và kinh nghiệm của mình." />

        <div className="resume-layout">
          <aside className="resume-aside card" aria-label="Thông tin cá nhân">
            <div className="resume-aside__profile">
              <img src={profile.avatar} alt={`Ảnh của ${profile.fullName}`} className="resume-aside__avatar" width="112" height="112" loading="lazy" />
              <h2 className="resume-aside__name">{profile.fullName}</h2>
              <p className="resume-aside__role">{profile.role}</p>
            </div>
            <PersonalInfo />
            <div className="resume-aside__actions no-print">
              <Button icon="printer" onClick={() => window.print()}>
                In / Lưu PDF
              </Button>
              <Button to={ROUTES.CONTACT} variant="outline" icon="mail">
                Liên hệ mình
              </Button>
            </div>
          </aside>

          <div className="resume-main">
            <section aria-labelledby="objective-title">
              <h2 id="objective-title" className="resume-block__title">
                <Icon name="sparkle" /> Mục tiêu nghề nghiệp
              </h2>
              <Reveal className="objective card">
                <ul className="objective__list">
                  {profile.objective.map((line) => (
                    <li key={line}>
                      <Icon name="check" size={18} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>

            <section aria-labelledby="journey-title">
              <h2 id="journey-title" className="resume-block__title">
                <Icon name="clock" /> Hành trình
              </h2>
              <Tabs tabs={TABS} activeId={activeTab} onChange={setActiveTab} label="Hành trình học tập và làm việc" />
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
