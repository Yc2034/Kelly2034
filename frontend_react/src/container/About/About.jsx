import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { abouts, profile } from '../../data/content';
import { useLightbox } from '../../components';
import { Heart } from '../../components/Doodles';
import './About.scss';

const tapeColors = ['var(--sun)', 'var(--berry)', 'var(--sky)', 'var(--leaf)'];

// A card that tilts toward the pointer.
const TiltCard = ({ about, index, onOpen }) => {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      className="app__profile-item"
      style={{ rotateX, rotateY, '--tape': tapeColors[index % tapeColors.length] }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <button type="button" className="app__profile-img" onClick={onOpen} aria-label={`Open image: ${about.title}`}>
        <img src={about.imgUrl} alt={about.title} />
      </button>
      <h3 className="bold-text">{about.title}</h3>
      <p className="p-text">{about.description}</p>
    </motion.div>
  );
};

const About = () => {
  const openLightbox = useLightbox();
  const items = abouts.map((a) => ({ src: a.imgUrl, caption: a.title }));

  return (
    <>
      <div className="section-intro">
        <p className="eyebrow">
          <Heart />
          About me
        </p>
        <h2 className="head-text">
          People ignore <span>design</span>
          <br />
          that ignores <span>people</span>
        </h2>
        <p className="p-text">{profile.summary}</p>
      </div>

      <div className="app__profiles">
        {abouts.map((about, index) => (
          <TiltCard
            key={about.title + index}
            about={about}
            index={index}
            onOpen={() => openLightbox(items, index)}
          />
        ))}
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(About, 'app__about'),
  'about',
  'app__whitebg',
);
