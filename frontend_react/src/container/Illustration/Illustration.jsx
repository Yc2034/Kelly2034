import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { HiOutlineArrowsExpand, HiOutlineRefresh, HiOutlineEye } from 'react-icons/hi';

import { works } from '../../data/content';
import { useLightbox } from '../../components';
import { Flower } from '../../components/Doodles';
import './Illustration.scss';

// Every work tagged "Illustration" in content.js becomes a painting here.
const paintings = works.filter((w) => w.tags.includes('Illustration'));

// Which painting shows first (index into the list above).
const FIRST_PAINTING = Math.min(1, paintings.length - 1);

const brushes = [
  { label: 'S', radius: 38 },
  { label: 'M', radius: 70 },
  { label: 'L', radius: 120 },
];

const Illustration = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const lastPoint = useRef(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const [active, setActive] = useState(FIRST_PAINTING);
  const [brush, setBrush] = useState(brushes[1].radius);
  const [revealed, setRevealed] = useState(false);
  const [hasPainted, setHasPainted] = useState(false);
  const [hovering, setHovering] = useState(false);
  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const reduceMotion = useReducedMotion();
  const inView = useInView(sectionRef, { amount: 0.45 });
  const openLightbox = useLightbox();

  // Cover the canvas with a sheet of paper.
  const fillPaper = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { width, height } = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    sizeRef.current = { w: width, h: height };

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(251, 246, 238, 0.9)';
    ctx.fillRect(0, 0, width, height);

    // A few soft gesso marks so the paper feels hand-primed.
    for (let i = 0; i < 26; i += 1) {
      ctx.fillStyle = `rgba(236, 222, 200, ${0.18 + Math.random() * 0.2})`;
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * width,
        Math.random() * height,
        60 + Math.random() * 220,
        18 + Math.random() * 60,
        Math.random() * Math.PI,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }, []);

  const dab = useCallback((x, y, radius) => {
    const ctx = canvasRef.current.getContext('2d');
    const r = radius * (0.85 + Math.random() * 0.3);
    const g = ctx.createRadialGradient(x, y, r * 0.25, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,0.95)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const strokeTo = useCallback(
    (x, y, radius) => {
      const from = lastPoint.current || { x, y };
      const dist = Math.hypot(x - from.x, y - from.y);
      const steps = Math.max(1, Math.ceil(dist / (radius / 4)));
      for (let i = 1; i <= steps; i += 1) {
        dab(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps, radius);
      }
      lastPoint.current = { x, y };
    },
    [dab],
  );

  // A demo brush stroke that sweeps across the paper.
  const demoStroke = useCallback(() => {
    if (reduceMotion) return () => {};
    const { w, h } = sizeRef.current;
    let frame;
    const start = performance.now();
    const duration = 1500;
    lastPoint.current = null;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const x = w * (0.42 + 0.54 * t);
      const y = h * (0.5 + Math.sin(t * Math.PI * 2.2) * 0.16);
      strokeTo(x, y, Math.max(70, w / 14));
      if (t < 1) frame = requestAnimationFrame(step);
      else lastPoint.current = null;
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion, strokeTo]);

  // Fresh paper whenever the painting changes or the width changes.
  useEffect(() => {
    fillPaper();
    setRevealed(false);
    let lastWidth = sizeRef.current.w;
    const ro = new ResizeObserver(() => {
      const { width } = canvasRef.current.getBoundingClientRect();
      if (Math.abs(width - lastWidth) > 2) {
        lastWidth = width;
        fillPaper();
      }
    });
    ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, [active, fillPaper]);

  useEffect(() => {
    if (inView) return demoStroke();
    return undefined;
  }, [inView, active, demoStroke]);

  const localPoint = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerMove = (e) => {
    // Don't paint under the text panel and painting picker.
    const overUi = Boolean(e.target.closest('.illus__panel, .illus__palette'));
    if (overUi !== !hovering) setHovering(!overUi);
    if (overUi) {
      lastPoint.current = null;
      return;
    }
    const { x, y } = localPoint(e);
    cursorX.set(x);
    cursorY.set(y);
    if (e.pointerType === 'touch' && e.buttons === 0) return;
    strokeTo(x, y, brush);
    if (!hasPainted) setHasPainted(true);
  };

  const resetPaper = () => {
    fillPaper();
    setRevealed(false);
    lastPoint.current = null;
  };

  const choose = (i) => {
    if (i === active) return;
    setActive(i);
    lastPoint.current = null;
  };

  const painting = paintings[active];
  const lightboxItems = paintings.map((p) => ({ src: p.imgUrl, caption: p.description }));

  return (
    <section
      id="illustration"
      ref={sectionRef}
      className={`illus ${revealed ? 'is-revealed' : ''}`}
      onPointerMove={onPointerMove}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => {
        setHovering(false);
        lastPoint.current = null;
      }}
      onPointerUp={() => { lastPoint.current = null; }}
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={painting.imgUrl}
          className="illus__painting"
          src={painting.imgUrl}
          alt={painting.description}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          draggable="false"
        />
      </AnimatePresence>

      <canvas ref={canvasRef} className="illus__paper" aria-hidden="true" />

      <motion.div
        className={`illus__cursor ${hovering && !revealed ? 'is-visible' : ''}`}
        style={{ x: cursorX, y: cursorY, width: brush * 2, height: brush * 2, marginLeft: -brush, marginTop: -brush }}
        aria-hidden="true"
      />

      <div className="illus__layout">
        <motion.div
          className="illus__panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">
            <Flower />
            Illustration
          </p>
          <h2 className="head-text">
            Paint the <em>background</em>
          </h2>
          <p className="p-text">
            Move your brush across the paper to uncover the painting underneath. Each one is a piece
            from my illustration work. Pick another below.
          </p>

          <div className="illus__tools">
            <div className="illus__brushes" role="group" aria-label="Brush size">
              {brushes.map((b) => (
                <button
                  type="button"
                  key={b.label}
                  className={brush === b.radius ? 'is-active' : ''}
                  onClick={() => setBrush(b.radius)}
                  aria-pressed={brush === b.radius}
                  aria-label={`Brush size ${b.label}`}
                >
                  <i style={{ width: 6 + b.radius / 8, height: 6 + b.radius / 8 }} />
                </button>
              ))}
            </div>
            <button type="button" className="illus__tool" onClick={() => setRevealed(true)}>
              <HiOutlineEye />
              Reveal all
            </button>
            <button type="button" className="illus__tool" onClick={resetPaper}>
              <HiOutlineRefresh />
              Fresh paper
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {!hasPainted && !revealed && (
            <motion.p
              className="illus__hint hand-text"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              psst, move your mouse (or finger) here ✎
            </motion.p>
          )}
        </AnimatePresence>

        <div className="illus__palette">
          <div className="illus__swatches" role="tablist" aria-label="Choose a painting">
            {paintings.map((p, i) => (
              <button
                type="button"
                role="tab"
                aria-selected={i === active}
                key={p.imgUrl}
                className={`illus__swatch ${i === active ? 'is-active' : ''}`}
                onClick={() => choose(i)}
                title={p.description}
              >
                <img src={p.imgUrl} alt={p.description} loading="lazy" />
              </button>
            ))}
          </div>
          <div className="illus__caption">
            <span className="hand-text">{painting.description}</span>
            <button type="button" className="illus__tool" onClick={() => openLightbox(lightboxItems, active)}>
              <HiOutlineArrowsExpand />
              View full painting
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Illustration;
