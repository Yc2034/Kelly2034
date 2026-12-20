import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

import './Lightbox.scss';

const LightboxContext = createContext(() => {});

// open(items, index): items are { src, caption }.
export const useLightbox = () => useContext(LightboxContext);

export const LightboxProvider = ({ children }) => {
  const [state, setState] = useState(null);
  const [zoomed, setZoomed] = useState(false);

  const open = useCallback((items, index = 0) => {
    setZoomed(false);
    setState({ items, index });
  }, []);
  const close = useCallback(() => setState(null), []);
  const step = useCallback((dir) => {
    setZoomed(false);
    setState((s) => s && { ...s, index: (s.index + dir + s.items.length) % s.items.length });
  }, []);

  useEffect(() => {
    if (!state) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [state, close, step]);

  const item = state && state.items[state.index];
  const many = state && state.items.length > 1;
  const value = useMemo(() => open, [open]);

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            className={`lightbox ${zoomed ? 'is-zoomed' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={item.caption || 'Image preview'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button type="button" className="lightbox__btn lightbox__close" onClick={close} aria-label="Close">
              <HiX />
            </button>

            <div className="lightbox__stage">
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, scale: 0.94, rotate: -1.5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={item.src}
                  alt={item.caption || ''}
                  onClick={() => setZoomed((z) => !z)}
                  title={zoomed ? 'Click to fit' : 'Click to zoom'}
                />
                {(item.caption || many) && (
                  <figcaption>
                    <span className="hand-text">{item.caption}</span>
                    {many && <small>{`${state.index + 1} / ${state.items.length}`}</small>}
                  </figcaption>
                )}
              </motion.figure>
            </div>

            {many && (
              <>
                <button
                  type="button"
                  className="lightbox__btn lightbox__prev"
                  onClick={(e) => { e.stopPropagation(); step(-1); }}
                  aria-label="Previous image"
                >
                  <HiChevronLeft />
                </button>
                <button
                  type="button"
                  className="lightbox__btn lightbox__next"
                  onClick={(e) => { e.stopPropagation(); step(1); }}
                  aria-label="Next image"
                >
                  <HiChevronRight />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  );
};

export default LightboxProvider;
