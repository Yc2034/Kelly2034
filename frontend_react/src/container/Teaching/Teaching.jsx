import React, { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { HiArrowRight } from 'react-icons/hi';

import { teaching } from '../../data/content';
import { teachingPhotos } from '../../data/teachingPhotos';
import { useLightbox } from '../../components';
import { Sun, Star, Heart, Flower, Sparkle, CurlyArrow } from '../../components/Doodles';
import './Teaching.scss';

const approachIcons = [Star, Heart, Flower, Sparkle];
const noteColors = ['var(--sun)', 'var(--berry)', 'var(--sky)', 'var(--leaf)'];
const tilts = [-3, 2.5, -1.5, 3, -2.5, 1.5];

// Photos and handwritten notes, alternating along the line.
const buildRoll = () => {
  const items = [];
  const count = Math.max(teachingPhotos.length, teaching.notes.length);
  for (let i = 0; i < count; i += 1) {
    if (teachingPhotos[i]) items.push({ type: 'photo', index: i, ...teachingPhotos[i] });
    if (teaching.notes[i]) items.push({ type: 'note', text: teaching.notes[i], color: noteColors[i % noteColors.length] });
  }
  return items;
};

const roll = buildRoll();

const ArtLine = () => {
  const rollRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const distRef = useRef(0);
  const [dist, setDist] = useState(0);
  const openLightbox = useLightbox();

  // How far the track has to travel sideways = how much extra height the section needs.
  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const d = Math.max(0, trackRef.current.scrollWidth - viewportRef.current.clientWidth);
      distRef.current = d;
      setDist(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: rollRef, offset: ['start start', 'end end'] });
  const rawX = useTransform(scrollYProgress, (p) => -p * distRef.current);
  const x = useSpring(rawX, { stiffness: 220, damping: 40, mass: 0.4 });

  // Pictures swing on their pegs when you scroll fast.
  const velocity = useVelocity(scrollYProgress);
  const swing = useSpring(useTransform(velocity, [-2, 0, 2], [10, 0, -10], { clamp: true }), {
    stiffness: 120,
    damping: 8,
  });

  const photos = teachingPhotos.map(({ src, caption }) => ({ src, caption }));

  return (
    <div className="artline" ref={rollRef} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="artline__sticky" ref={viewportRef}>
        <motion.div className="artline__track" ref={trackRef} style={{ x }}>
          <div className="artline__title">
            <p className="eyebrow">From the art room</p>
            <h3>
              Our class
              <br />
              drying line
            </h3>
            <p className="hand-text">
              keep scrolling to walk along it
              <CurlyArrow className="artline__arrow" />
            </p>
          </div>

          {roll.map((item, i) => (
            <motion.div
              key={item.type === 'photo' ? item.src : item.text}
              className={`artline__item artline__item--${item.type}`}
              style={{ rotate: swing }}
            >
              <span className="artline__peg" aria-hidden="true" />
              {item.type === 'photo' ? (
                <button
                  type="button"
                  className="artline__photo"
                  style={{ '--tilt': `${tilts[i % tilts.length]}deg` }}
                  onClick={() => openLightbox(photos, item.index)}
                  aria-label={`Open photo: ${item.caption}`}
                >
                  <img src={item.src} alt={item.caption} draggable="false" />
                  <span className="hand-text">{item.caption}</span>
                </button>
              ) : (
                <div className="artline__note" style={{ '--tilt': `${tilts[i % tilts.length]}deg`, background: item.color }}>
                  <p className="hand-text">{item.text}</p>
                </div>
              )}
            </motion.div>
          ))}

          <div className="artline__end">
            <Sun className="artline__end-sun" />
            <h3>
              Every child
              <br />
              is an <em>artist.</em>
            </h3>
            <a href="#contact" className="btn">
              Let&apos;s talk about classes
              <HiArrowRight />
            </a>
          </div>
        </motion.div>

        <div className="artline__progress" aria-hidden="true">
          <motion.span style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </div>
  );
};

const Teaching = () => (
  <section id="teaching" className="teaching">
    <div className="teaching__intro">
      <motion.div
        className="section-intro"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">
          <Sun />
          Teaching
        </p>
        {/* eslint-disable-next-line react/no-danger */}
        <h2 className="head-text" dangerouslySetInnerHTML={{ __html: teaching.title }} />
        <p className="p-text">{teaching.intro}</p>
      </motion.div>

      <ul className="teaching__facts">
        {teaching.facts.map((fact, i) => (
          <motion.li
            key={fact.label}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilts[i] / 2 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: 0, y: -6 }}
          >
            <strong>{fact.value}</strong>
            <span>{fact.label}</span>
          </motion.li>
        ))}
      </ul>

      <div className="teaching__approach">
        <h3 className="hand-text">How I teach</h3>
        <div className="teaching__approach-grid">
          {teaching.approach.map((card, i) => {
            const Icon = approachIcons[i % approachIcons.length];
            return (
              <motion.article
                key={card.title}
                style={{ '--card-color': card.color }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <Icon className="teaching__approach-icon" color={card.color} />
                <h4 className="bold-text">{card.title}</h4>
                <p className="p-text">{card.text}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>

    <ArtLine />
  </section>
);

export default Teaching;
