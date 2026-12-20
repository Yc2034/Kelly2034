import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { works } from '../../data/content';
import { useLightbox } from '../../components';
import { Sparkle } from '../../components/Doodles';
import './Work.scss';

const filters = ['All', 'UI', 'Graphic', 'Illustration', 'Publisher'];
const tagColors = {
  UI: 'var(--sky)',
  Graphic: 'var(--sun)',
  Illustration: 'var(--berry)',
  Publisher: 'var(--leaf)',
};

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const openLightbox = useLightbox();

  const filterWork = activeFilter === 'All' ? works : works.filter((work) => work.tags.includes(activeFilter));
  const lightboxItems = filterWork.map((w) => ({ src: w.imgUrl, caption: w.description }));

  return (
    <>
      <div className="section-intro">
        <p className="eyebrow">
          <Sparkle />
          Design work
        </p>
        <h2 className="head-text">
          My Creative <span>Portfolio</span> Section
        </h2>
      </div>

      <div className="app__work-filter" role="tablist" aria-label="Filter work">
        {filters.map((item) => {
          const count = item === 'All' ? works.length : works.filter((w) => w.tags.includes(item)).length;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === item}
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`app__work-filter-item ${activeFilter === item ? 'item-active' : ''}`}
            >
              {activeFilter === item && (
                <motion.span layoutId="work-filter" className="app__work-filter-bg" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span className="app__work-filter-label">
                {item}
                <small>{count}</small>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="app__work-portfolio">
        <AnimatePresence mode="popLayout">
          {filterWork.map((work, index) => (
            <motion.button
              type="button"
              layout
              key={work.imgUrl}
              className="app__work-item"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              onClick={() => openLightbox(lightboxItems, index)}
            >
              <div className="app__work-img">
                <img src={work.imgUrl} alt={work.description} loading="lazy" />
              </div>

              <div className="app__work-content">
                <span className="app__work-tag" style={{ '--tag': tagColors[work.tags[0]] }}>
                  {work.tags[0]}
                </span>
                <h4 className="bold-text">{work.title}</h4>
                <p className="p-text">{work.description}</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Work, 'app__works'),
  'work',
  'app__primarybg',
);
