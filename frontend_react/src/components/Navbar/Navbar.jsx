import React, { useEffect, useState } from 'react';
import { HiMenuAlt4, HiX } from 'react-icons/hi';
import { AnimatePresence, motion } from 'framer-motion';

import { images, sections } from '../../constants';
import useActiveSection from '../../hooks/useActiveSection';
import './Navbar.scss';

const ids = sections.map((s) => s.id);

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`app__navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="#home" className="app__navbar-logo" aria-label="Back to top">
          <img src={images.logo} alt="logo" />
        </a>

        <ul className="app__navbar-links">
          {sections.map(({ id, label }) => (
            <li key={`link-${id}`}>
              <a href={`#${id}`} className={active === id ? 'is-active' : ''}>
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="app__navbar-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="app__navbar-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn app__navbar-cta">Say hi ✿</a>

        <button type="button" className="app__navbar-menu" onClick={() => setToggle(true)} aria-label="Open menu">
          <HiMenuAlt4 />
        </button>
      </nav>

      <AnimatePresence>
        {toggle && (
          <motion.div
            className="app__navbar-sheet"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
          >
            <button type="button" className="app__navbar-close" onClick={() => setToggle(false)} aria-label="Close menu">
              <HiX />
            </button>
            <ul>
              {sections.map(({ id, label }, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.04 }}
                >
                  <a href={`#${id}`} onClick={() => setToggle(false)} className={active === id ? 'is-active' : ''}>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
