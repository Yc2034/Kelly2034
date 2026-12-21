import React from 'react';

import { useLightbox } from '../../components';

const tilts = [-1.6, 1.2, -0.8, 1.6, -1.2, 0.8];
const tapes = ['var(--sun)', 'var(--berry)', 'var(--sky)', 'var(--leaf)'];

// Prints pinned to a board with washi tape.
const GraphicBoard = ({ items }) => {
  const openLightbox = useLightbox();
  const full = items.map((w) => ({ src: w.imgUrl, caption: w.description }));

  return (
    <div className="graphic-board">
      {items.map((work, i) => (
        <button
          type="button"
          key={work.imgUrl}
          className="graphic-board__print"
          style={{ '--tilt': `${tilts[i % tilts.length]}deg`, '--tape': tapes[i % tapes.length] }}
          onClick={() => openLightbox(full, i)}
        >
          <img src={work.thumb || work.imgUrl} alt={work.description} loading="lazy" decoding="async" />
          <span className="hand-text">{work.description}</span>
        </button>
      ))}
    </div>
  );
};

export default GraphicBoard;
