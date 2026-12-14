import PageTransition from '../components/common/PageTransition';
import ContactBanner from '../components/home/ContactBanner';
import FeaturedProjects from '../components/home/FeaturedProjects';
import Hero from '../components/home/Hero';
import SkillsMarquee from '../components/home/SkillsMarquee';
import StatsStrip from '../components/home/StatsStrip';
import '../components/home/HomeSections.css';

export default function Home() {
  return (
    <PageTransition variant="fadeUp" className="page--home">
      <Hero />
      <StatsStrip />
      <SkillsMarquee />
      <FeaturedProjects />
      <ContactBanner />
    </PageTransition>
  );
}
