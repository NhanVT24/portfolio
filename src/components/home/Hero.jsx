import { motion } from 'framer-motion';
import { profile } from '../../data/profile';
import { ROUTES } from '../../constants/routes';
import { fadeUpItem, staggerContainer } from '../../constants/transitions';
import Button from '../common/Button';
import SocialLinks from '../common/SocialLinks';
import Typewriter from '../common/Typewriter';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <motion.div className="hero__content" variants={staggerContainer} initial="hidden" animate="visible">
        <motion.p variants={fadeUpItem} className="hero__badge">
          <span className="hero__status" aria-hidden="true" />
          {profile.availability}
        </motion.p>

        <motion.h1 variants={fadeUpItem} id="hero-title" className="hero__title">
          Xin chào, mình là <span className="text-gradient">{profile.fullName}</span>
        </motion.h1>

        <motion.p variants={fadeUpItem} className="hero__role">
          <Typewriter words={profile.rotatingRoles} />
        </motion.p>

        <motion.p variants={fadeUpItem} className="hero__intro">
          {profile.tagline}
        </motion.p>

        <motion.div variants={fadeUpItem} className="hero__actions">
          <Button to={ROUTES.RESUME} size="lg" iconRight="arrowRight">
            Xem hồ sơ chi tiết
          </Button>
          <Button to={ROUTES.PROJECTS} size="lg" variant="outline" icon="grid">
            Xem dự án
          </Button>
          <Button to={`${ROUTES.RESUME}?print=1`} size="lg" variant="ghost" icon="download">
            Tải CV
          </Button>
        </motion.div>

        <motion.div variants={fadeUpItem} className="hero__socials">
          <SocialLinks />
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__visual"
        initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <div className="hero__avatar-ring">
          <img
            src={profile.avatar}
            alt={`Ảnh đại diện của ${profile.fullName}`}
            width="360"
            height="360"
            fetchPriority="high"
            className="hero__avatar"
          />
        </div>
        {profile.heroChips.map((chip, i) => (
          <motion.div
            key={chip}
            className={`hero__chip ${i === 0 ? 'hero__chip--top' : 'hero__chip--bottom'}`}
            animate={{ y: i === 0 ? [0, -10, 0] : [0, 10, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            {chip}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
