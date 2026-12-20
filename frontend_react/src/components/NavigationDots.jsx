import React from 'react';

import { sections } from '../constants';
import useActiveSection from '../hooks/useActiveSection';

const ids = sections.map((s) => s.id);

const NavigationDots = () => {
  const active = useActiveSection(ids);

  return (
    <nav className="app__navigation" aria-label="Section navigation">
      {sections.map(({ id, label }) => (
        <a
          href={`#${id}`}
          key={id}
          aria-label={label}
          className={`app__navigation-dot ${active === id ? 'is-active' : ''}`}
        >
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
};

export default NavigationDots;
