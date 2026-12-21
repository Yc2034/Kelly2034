import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowLeft, HiArrowRight, HiOutlineArrowsExpand } from 'react-icons/hi';

import { useLightbox } from '../../components';

// One browser window that shows the chosen project, with the list of projects beside it.
const UiViewer = ({ items }) => {
  const [active, setActive] = useState(0);
  const openLightbox = useLightbox();
  const work = items[active];
  const full = items.map((w) => ({ src: w.imgUrl, caption: w.description }));
  const step = (dir) => setActive((a) => (a + dir + items.length) % items.length);

  return (
    <div className="ui-viewer">
      <div className="ui-viewer__window">
        <div className="ui-viewer__chrome">
          <span className="ui-viewer__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="ui-viewer__address">{work.description}</span>
        </div>

        <button
          type="button"
          className="ui-viewer__screen"
          onClick={() => openLightbox(full, active)}
          aria-label={`Open full image: ${work.description}`}
        >
          <AnimatePresence initial={false}>
            <motion.img
              key={work.imgUrl}
              src={work.thumb || work.imgUrl}
              alt={work.description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              decoding="async"
            />
          </AnimatePresence>
          <span className="ui-viewer__zoom">
            <HiOutlineArrowsExpand />
            View full design
          </span>
        </button>

        <div className="ui-viewer__nav">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project">
            <HiArrowLeft />
          </button>
          <span>{`${String(active + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`}</span>
          <button type="button" onClick={() => step(1)} aria-label="Next project">
            <HiArrowRight />
          </button>
        </div>
      </div>

      <ol className="ui-viewer__list">
        {items.map((w, i) => (
          <li key={w.imgUrl}>
            <button
              type="button"
              className={i === active ? 'is-active' : ''}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className="ui-viewer__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="ui-viewer__text">
                <strong>{w.description}</strong>
                <small>{w.title}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default UiViewer;
