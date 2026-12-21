import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { works } from '../../data/content';
import { Sparkle } from '../../components/Doodles';
import GraphicBoard from './GraphicBoard';
import UiViewer from './UiViewer';
import PictureBook from './PictureBook';
import './Work.scss';

// Illustration has its own section, so Work shows the other three kinds.
// `tag` matches the tags in content.js; each kind gets its own way of being shown.
const categories = [
  { tag: 'Graphic', label: 'Graphic Design', note: 'posters · branding · editorial', color: 'var(--sun)', Panel: GraphicBoard },
  { tag: 'UI', label: 'UI / UX Design', note: 'websites · apps', color: 'var(--sky)', Panel: UiViewer },
  { tag: 'Publisher', label: 'Picture Books', note: 'published illustrations', color: 'var(--berry)', Panel: PictureBook },
];

const Work = () => {
  const [active, setActive] = useState(0);
  const category = categories[active];
  const items = works.filter((w) => w.tags.includes(category.tag));
  const { Panel } = category;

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

      <div className="work">
        <div className="work__tabs" role="tablist" aria-label="Kinds of work">
          {categories.map((c, i) => (
            <button
              type="button"
              role="tab"
              key={c.tag}
              id={`work-tab-${c.tag}`}
              aria-selected={active === i}
              aria-controls="work-panel"
              className={`work__tab ${active === i ? 'is-active' : ''}`}
              style={{ '--tab': c.color }}
              onClick={() => setActive(i)}
            >
              <span>{c.label}</span>
              <small>{works.filter((w) => w.tags.includes(c.tag)).length}</small>
            </button>
          ))}
        </div>

        <div className="work__sheet" id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${category.tag}`} style={{ '--tab': category.color }}>
          <p className="work__note hand-text">{category.note}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category.tag}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <Panel items={items} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(Work, 'app__works'),
  'work',
  'app__whitebg',
);
