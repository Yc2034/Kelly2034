import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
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

// Photos and handwritten notes, alternating along a line.
const buildRoll = (photos, notes) => {
  const items = [];
  const count = Math.max(photos.length, notes.length);
  for (let i = 0; i < count; i += 1) {
    if (photos[i]) items.push({ type: 'photo', index: i, ...photos[i] });
    if (notes[i]) items.push({ type: 'note', text: notes[i], color: noteColors[i % noteColors.length] });
  }
  return items;
};

// One wall per category in content.js. Photos whose prefix matches no wall go on the first one.
const known = teaching.walls.map((w) => w.category);
const walls = teaching.walls.map((wall, i) => {
  const photos = teachingPhotos.filter(
    (p) => p.category === wall.category || (i === 0 && !known.includes(p.category)),
  );
  return { ...wall, photos, roll: buildRoll(photos, wall.notes || []) };
});

const WallRow = ({ wall, rowIndex, isLast, progress, swing, onMeasure }) => {
  const rowRef = useRef(null);
  const trackRef = useRef(null);
  const distRef = useRef(0);
  const openLightbox = useLightbox();

  useLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current || !rowRef.current) return;
      const d = Math.max(0, trackRef.current.scrollWidth - rowRef.current.clientWidth);
      distRef.current = d;
      onMeasure(rowIndex, d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    ro.observe(rowRef.current);
    return () => ro.disconnect();
  }, [rowIndex, onMeasure]);

  // Every row reaches its end at the same moment, so longer rows move faster.
  const rawX = useTransform(progress, (p) => -p * distRef.current);
  const x = useSpring(rawX, { stiffness: 220, damping: 40, mass: 0.4 });
  const lightboxItems = wall.photos.map(({ src, caption }) => ({ src, caption }));

  return (
    <div className="artline__row" ref={rowRef}>
      <motion.div className="artline__track" ref={trackRef} style={{ x }}>
        <motion.div className="artline__item artline__item--label" style={{ rotate: swing }}>
          <span className="artline__peg" aria-hidden="true" />
          <div className="artline__label" style={{ '--label': wall.color }}>
            <span className="artline__label-num">{wall.category}</span>
            <h3>{wall.title}</h3>
            {wall.subtitle && <p className="hand-text">{wall.subtitle}</p>}
            <small>{`${wall.photos.length} photo${wall.photos.length === 1 ? '' : 's'}`}</small>
          </div>
          {rowIndex === 0 && (
            <p className="artline__hint hand-text">
              keep scrolling
              <CurlyArrow className="artline__arrow" />
            </p>
          )}
        </motion.div>

        {wall.roll.map((item, i) => (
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
                style={{ '--tilt': `${tilts[(i + rowIndex) % tilts.length]}deg` }}
                onClick={() => openLightbox(lightboxItems, item.index)}
                aria-label={`Open photo: ${item.caption}`}
              >
                <img src={item.src} alt={item.caption} loading="lazy" draggable="false" />
                <span className="hand-text">{item.caption}</span>
              </button>
            ) : (
              <div className="artline__note" style={{ '--tilt': `${tilts[(i + rowIndex) % tilts.length]}deg`, background: item.color }}>
                <p className="hand-text">{item.text}</p>
              </div>
            )}
          </motion.div>
        ))}

        {isLast && (
          <div className="artline__end">
            <Sun className="artline__end-sun" />
            <h3>
              Every child is an <em>artist.</em>
            </h3>
            <a href="#contact" className="btn">
              Let&apos;s talk about classes
              <HiArrowRight />
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const ArtLine = () => {
  const rollRef = useRef(null);
  const [dists, setDists] = useState(() => walls.map(() => 0));

  const onMeasure = useCallback((i, d) => {
    setDists((prev) => (prev[i] === d ? prev : prev.map((v, j) => (j === i ? d : v))));
  }, []);

  const { scrollYProgress } = useScroll({ target: rollRef, offset: ['start start', 'end end'] });

  // Pictures swing on their pegs when you scroll fast.
  const velocity = useVelocity(scrollYProgress);
  const swing = useSpring(useTransform(velocity, [-2, 0, 2], [10, 0, -10], { clamp: true }), {
    stiffness: 120,
    damping: 8,
  });

  return (
    <div className="artline" ref={rollRef} style={{ height: `calc(100vh + ${Math.max(...dists)}px)` }}>
      <div className="artline__sticky">
        <div className="artline__rows">
          {walls.map((wall, i) => (
            <WallRow
              key={wall.category}
              wall={wall}
              rowIndex={i}
              isLast={i === walls.length - 1}
              progress={scrollYProgress}
              swing={swing}
              onMeasure={onMeasure}
            />
          ))}
        </div>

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
