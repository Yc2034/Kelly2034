import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';

import { useLightbox } from '../../components';
import useMediaQuery from '../../hooks/useMediaQuery';

// A small picture book: a title page, one page per illustration, and "The End".
// On wide screens it opens as a two-page spread and the pages turn; on phones it shows one page.

const Page = ({ page, side, onOpen }) => {
  if (page.type === 'title') {
    return (
      <div className={`book__page book__page--${side} book__page--text`}>
        <p className="eyebrow">Published work</p>
        <h3>
          Picture
          <br />
          <em>books</em>
        </h3>
        <p className="p-text">Illustrations I painted for published children&apos;s books.</p>
        <p className="hand-text book__hint">turn the page →</p>
      </div>
    );
  }
  if (page.type === 'end') {
    return (
      <div className={`book__page book__page--${side} book__page--text book__page--end`}>
        <h3>The End</h3>
        <p className="hand-text">thanks for reading ✿</p>
      </div>
    );
  }
  if (page.type === 'blank') {
    return <div className={`book__page book__page--${side}`} />;
  }
  return (
    <div className={`book__page book__page--${side}`}>
      <button type="button" className="book__art" onClick={() => onOpen(page.index)} aria-label={`Open illustration ${page.index + 1}`}>
        <img src={page.src} alt={page.caption} loading="lazy" decoding="async" draggable="false" />
      </button>
      <div className="book__foot">
        <span className="hand-text">{page.caption}</span>
        <span className="book__num">{page.number}</span>
      </div>
    </div>
  );
};

const PictureBook = ({ items }) => {
  const single = useMediaQuery('(max-width: 720px)');
  const openLightbox = useLightbox();
  const [spread, setSpread] = useState(0);
  const [page, setPage] = useState(0);
  const [flip, setFlip] = useState(null); // 1 = forward, -1 = back

  const pages = [
    { type: 'title' },
    ...items.map((w, i) => ({ type: 'art', index: i, src: w.imgUrl, caption: w.description, number: i + 1 })),
    { type: 'end' },
  ];
  if (pages.length % 2) pages.splice(pages.length - 1, 0, { type: 'blank' });

  const full = items.map((w) => ({ src: w.imgUrl, caption: w.description }));
  const onOpen = (i) => openLightbox(full, i);
  const spreads = pages.length / 2;

  const go = (dir) => {
    if (single) {
      setPage((p) => Math.min(pages.length - 1, Math.max(0, p + dir)));
      return;
    }
    if (flip) return;
    if ((dir > 0 && spread < spreads - 1) || (dir < 0 && spread > 0)) setFlip(dir);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  };

  const atStart = single ? page === 0 : spread === 0;
  const atEnd = single ? page === pages.length - 1 : spread === spreads - 1;
  const label = single ? `${page + 1} / ${pages.length}` : `${spread * 2 + 1}–${spread * 2 + 2} / ${pages.length}`;

  // While a page turns, the pages underneath already show where it is going.
  const l = spread * 2;
  let left = pages[l];
  let right = pages[l + 1];
  let leaf = null;
  if (flip === 1) {
    right = pages[l + 3];
    leaf = { front: pages[l + 1], back: pages[l + 2] };
  } else if (flip === -1) {
    left = pages[l - 2];
    leaf = { front: pages[l], back: pages[l - 1] };
  }

  return (
    <div className="book-wrap">
      {single ? (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div className="book book--single" tabIndex={0} onKeyDown={onKeyDown} aria-label="Picture book">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={page}
              className="book__single"
              initial={{ opacity: 0, rotateY: -12 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 12 }}
              transition={{ duration: 0.25 }}
            >
              <Page page={pages[page]} side="right" onOpen={onOpen} />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        <div className="book" tabIndex={0} onKeyDown={onKeyDown} aria-label="Picture book. Use the arrow keys to turn pages.">
          <Page page={left} side="left" onOpen={onOpen} />
          <Page page={right} side="right" onOpen={onOpen} />

          {leaf && (
            <motion.div
              className={`book__leaf book__leaf--${flip === 1 ? 'right' : 'left'}`}
              initial={{ rotateY: 0 }}
              animate={{ rotateY: flip === 1 ? -180 : 180 }}
              transition={{ duration: 0.75, ease: [0.45, 0, 0.25, 1] }}
              onAnimationComplete={() => {
                setSpread((s) => s + flip);
                setFlip(null);
              }}
            >
              <div className="book__face book__face--front">
                <Page page={leaf.front} side={flip === 1 ? 'right' : 'left'} onOpen={onOpen} />
              </div>
              <div className="book__face book__face--back">
                <Page page={leaf.back} side={flip === 1 ? 'left' : 'right'} onOpen={onOpen} />
              </div>
            </motion.div>
          )}

          {!atEnd && (
            <button type="button" className="book__corner book__corner--next" onClick={() => go(1)} aria-label="Turn to the next page" />
          )}
          {!atStart && (
            <button type="button" className="book__corner book__corner--prev" onClick={() => go(-1)} aria-label="Turn to the previous page" />
          )}
        </div>
      )}

      <div className="book__controls">
        <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="Previous page">
          <HiArrowLeft />
        </button>
        <span>{label}</span>
        <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="Next page">
          <HiArrowRight />
        </button>
      </div>
    </div>
  );
};

export default PictureBook;
