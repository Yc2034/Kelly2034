import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion';
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi';

import { teaching } from '../../data/content';
import { teachingPhotos } from '../../data/teachingPhotos';
import { useLightbox } from '../../components';
import { Sun } from '../../components/Doodles';
import './Teaching.scss';

const noteColors = ['var(--sun)', 'var(--berry)', 'var(--sky)', 'var(--leaf)'];
const tilts = [-3, 2.5, -1.5, 3, -2.5, 1.5];

// Photos with the notes spread evenly between them.
const buildRoll = (photos, notes) => {
  const after = new Map();
  notes.forEach((text, j) => {
    const at = photos.length ? Math.max(0, Math.round(((j + 1) * photos.length) / (notes.length + 1)) - 1) : -1;
    after.set(at, [...(after.get(at) || []), { type: 'note', text, color: noteColors[j % noteColors.length] }]);
  });
  const items = [...(after.get(-1) || [])];
  photos.forEach((photo, i) => {
    items.push({ type: 'photo', index: i, ...photo });
    items.push(...(after.get(i) || []));
  });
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

const isShort = (item) => item && item.type !== 'photo';

// Lay the two walls out as columns in a checkerboard: photos on the top line and photos on the
// lower line take turns, and a short item (name tag, note) on the top line shares its column
// with whatever hangs below it.
const buildColumns = () => {
  const [first, second] = walls;
  const top = [{ type: 'label', wall: 0 }, ...first.roll.map((it) => ({ ...it, wall: 0 }))];
  const bottom = second
    ? [{ type: 'label', wall: 1 }, ...second.roll.map((it) => ({ ...it, wall: 1 })), { type: 'end' }]
    : [{ type: 'end' }];
  const cols = [];
  let turn = 'top';
  while (top.length || bottom.length) {
    if (turn === 'top' && top.length) {
      const t = top.shift();
      cols.push({ top: t, bottom: isShort(t) && bottom.length ? bottom.shift() : null });
    } else if (bottom.length) {
      const b = bottom.shift();
      cols.push({ top: isShort(top[0]) ? top.shift() : null, bottom: b });
    }
    turn = turn === 'top' ? 'bottom' : 'top';
  }
  return cols;
};

const columns = buildColumns();

const Item = ({ item, tilt, swing, onOpen }) => {
  if (item.type === 'end') {
    return (
      <div className="artline__item artline__end">
        <Sun className="artline__end-sun" />
        <h3>
          Every child is an <em>artist.</em>
        </h3>
        <a href="#contact" className="btn">
          Let&apos;s talk about classes
          <HiArrowRight />
        </a>
      </div>
    );
  }

  const wall = walls[item.wall];
  return (
    <motion.div className={`artline__item artline__item--${item.type}`} style={{ rotate: swing }}>
      <span className="artline__peg" aria-hidden="true" />
      {item.type === 'label' && (
        <div className="artline__label" style={{ '--label': wall.color }}>
          <span className="artline__label-num">{wall.category}</span>
          <h3>{wall.title}</h3>
          {wall.subtitle && <p className="hand-text">{wall.subtitle}</p>}
          <small>{`${wall.photos.length} photo${wall.photos.length === 1 ? '' : 's'}`}</small>
          {item.wall === 0 && <p className="artline__hint hand-text">drag or swipe ↔</p>}
        </div>
      )}
      {item.type === 'photo' && (
        <button
          type="button"
          className="artline__photo"
          style={{ '--tilt': `${tilt}deg` }}
          onClick={() => onOpen(item.wall, item.index)}
          aria-label={`Open photo: ${item.caption}`}
        >
          <img src={item.src} alt={item.caption} loading="lazy" draggable="false" />
          <span className="hand-text">{item.caption}</span>
        </button>
      )}
      {item.type === 'note' && (
        <div className="artline__note" style={{ '--tilt': `${tilt}deg`, background: item.color }}>
          <p className="hand-text">{item.text}</p>
        </div>
      )}
    </motion.div>
  );
};

// A horizontal strip you can drag with the mouse, swipe on a trackpad or phone,
// or move with the arrow buttons, in either direction. Page scrolling is left alone.
const ArtLine = () => {
  const viewportRef = useRef(null);
  const drag = useRef({ active: false, moved: false });
  const glide = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });
  const scrollX = useMotionValue(0);
  const progress = useMotionValue(0);
  const openLightbox = useLightbox();

  // Pictures sway a little on their pegs while the strip moves.
  const velocity = useVelocity(scrollX);
  const swing = useSpring(useTransform(velocity, [-2500, 0, 2500], [5, 0, -5], { clamp: true }), {
    stiffness: 140,
    damping: 14,
  });

  const onScroll = useCallback(() => {
    const el = viewportRef.current;
    const max = el.scrollWidth - el.clientWidth;
    scrollX.set(el.scrollLeft);
    progress.set(max > 0 ? el.scrollLeft / max : 0);
    const start = el.scrollLeft < 4;
    const end = el.scrollLeft > max - 4;
    setEdges((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, [scrollX, progress]);

  useEffect(() => {
    onScroll();
    const ro = new ResizeObserver(onScroll);
    ro.observe(viewportRef.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(glide.current);
    };
  }, [onScroll]);

  // Mouse drag with a little glide after letting go. Touch and trackpads scroll natively.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = viewportRef.current;
    cancelAnimationFrame(glide.current);
    drag.current = {
      active: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0,
    };

    const onMove = (ev) => {
      const d = drag.current;
      const dx = ev.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 5) {
        d.moved = true;
        setDragging(true);
      }
      if (!d.moved) return;
      const now = performance.now();
      d.v = 0.8 * ((ev.clientX - d.lastX) / Math.max(1, now - d.lastT)) + 0.2 * d.v;
      d.lastX = ev.clientX;
      d.lastT = now;
      el.scrollLeft = d.startLeft - dx;
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      drag.current.active = false;
      setDragging(false);
      let v = -drag.current.v * 16;
      const step = () => {
        if (Math.abs(v) < 0.5) return;
        el.scrollLeft += v;
        v *= 0.93;
        glide.current = requestAnimationFrame(step);
      };
      if (drag.current.moved) glide.current = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // A drag shouldn't also open the photo it started on.
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const nudge = (dir) => {
    const el = viewportRef.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  const onOpen = (wallIndex, photoIndex) => {
    const items = walls[wallIndex].photos.map(({ src, caption }) => ({ src, caption }));
    openLightbox(items, photoIndex);
  };

  return (
    <div className="artline">
      <div
        className={`artline__viewport ${dragging ? 'is-dragging' : ''}`}
        ref={viewportRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        tabIndex={0}
        role="region"
        aria-label="Photos from class. Drag, swipe or use the arrow keys to look left and right."
      >
        <div className="artline__track">
          {columns.map((col, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <div className="artline__col" key={i}>
              {col.top && (
                <div className="artline__slot artline__slot--top">
                  <Item item={col.top} tilt={tilts[i % tilts.length]} swing={swing} onOpen={onOpen} />
                </div>
              )}
              {col.bottom && (
                <div className="artline__slot artline__slot--bottom">
                  <Item item={col.bottom} tilt={tilts[(i + 3) % tilts.length]} swing={swing} onOpen={onOpen} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="artline__controls">
        <button type="button" onClick={() => nudge(-1)} disabled={edges.start} aria-label="Scroll left">
          <HiArrowLeft />
        </button>
        <div className="artline__progress" aria-hidden="true">
          <motion.span style={{ scaleX: progress }} />
        </div>
        <button type="button" onClick={() => nudge(1)} disabled={edges.end} aria-label="Scroll right">
          <HiArrowRight />
        </button>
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
    </div>

    <ArtLine />
  </section>
);

export default Teaching;
