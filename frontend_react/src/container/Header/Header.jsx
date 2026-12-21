import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { HiArrowDown } from 'react-icons/hi';

import { images } from '../../constants';
import { profile } from '../../data/content';
import { Star, Sun, Heart, Squiggle, Flower, Rainbow, Sparkle, Spiral, Underline } from '../../components/Doodles';
import './Header.scss';

// Moves with the mouse; deeper layers move more.
const Parallax = ({ mx, my, depth, className, children }) => {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
};

// The three round badges floating around the photo.
const heroBadges = ['🎨', '🖍️', '✏️'];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Header = () => {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 80, damping: 20 });
  const my = useSpring(rawY, { stiffness: 80, damping: 20 });

  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section id="home" className="app__container hero" onPointerMove={onPointerMove}>
      <div className="hero__inner">
        <div className="hero__text">
          <motion.p className="eyebrow" {...fadeUp(0.05)}>
            <span className="hero__wave" role="img" aria-label="waving hand">👋</span>
            Hello, I am
          </motion.p>

          <motion.h1 className="hero__name" {...fadeUp(0.12)}>
            {profile.name}
            <Underline className="hero__underline" delay={0.7} />
          </motion.h1>

          <motion.p className="hero__headline" {...fadeUp(0.2)}>
            {profile.headline}
          </motion.p>

          <motion.p className="p-text hero__summary" {...fadeUp(0.28)}>
            {profile.summary}
          </motion.p>

          <motion.ul className="hero__roles" {...fadeUp(0.36)}>
            {profile.roles.map((role, i) => (
              <li key={role} className="chip">
                <i style={{ background: ['var(--coral)', 'var(--leaf)', 'var(--berry)', 'var(--sky)', 'var(--lilac)'][i % 5] }} />
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.div className="hero__cta" {...fadeUp(0.44)}>
            <a href="#teaching" className="btn">See my classroom</a>
            <a href="#illustration" className="btn btn--ghost">View illustrations</a>
          </motion.div>
        </div>

        <motion.div
          className="hero__art"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Parallax mx={mx} my={my} depth={-14} className="hero__blob-wrap">
            <div className="hero__blob" />
            <div className="hero__blob hero__blob--2" />
          </Parallax>

          <Parallax mx={mx} my={my} depth={8} className="hero__photo">
            <img src={images.profile} alt={profile.fullName} />
          </Parallax>

          <Parallax mx={mx} my={my} depth={26} className="hero__badges">
            {heroBadges.map((icon, i) => (
              <div className={`hero__badge hero__badge--${i + 1}`} key={`badge-${i}`}>
                <span aria-hidden="true">{icon}</span>
              </div>
            ))}
          </Parallax>

          <Parallax mx={mx} my={my} depth={18} className="hero__sticker">
            <span>📍</span>
            {profile.location}
          </Parallax>

          <Parallax mx={mx} my={my} depth={40} className="hero__doodles">
            <Star className="doodle d-star" />
            <Heart className="doodle d-heart" />
            <Sparkle className="doodle d-sparkle" />
            <Rainbow className="doodle d-rainbow" />
          </Parallax>
          <Parallax mx={mx} my={my} depth={-30} className="hero__doodles">
            <Sun className="doodle d-sun" />
            <Flower className="doodle d-flower" />
            <Squiggle className="doodle d-squiggle" />
            <Spiral className="doodle d-spiral" />
          </Parallax>
        </motion.div>
      </div>

      <a href="#teaching" className="hero__scroll hand-text">
        scroll to meet my class
        <HiArrowDown />
      </a>
    </section>
  );
};

export default Header;
