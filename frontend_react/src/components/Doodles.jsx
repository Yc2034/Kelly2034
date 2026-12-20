import React from 'react';
import { motion } from 'framer-motion';

// Hand-drawn style doodles used as decoration across the site.
const ink = '#34282a';

const Svg = ({ children, viewBox = '0 0 100 100', ...props }) => (
  <svg viewBox={viewBox} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

export const Star = ({ color = 'var(--sun)', ...props }) => (
  <Svg {...props}>
    <path
      d="M50 7 L61.5 36.5 L93 38 L68 57.5 L77 89 L50 71 L23 89 L32 57.5 L7 38 L38.5 36.5 Z"
      fill={color}
      stroke={ink}
      strokeWidth="4"
    />
  </Svg>
);

export const Sun = ({ color = 'var(--sun)', ...props }) => (
  <Svg {...props}>
    <circle cx="50" cy="50" r="19" fill={color} stroke={ink} strokeWidth="4" />
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4;
      return (
        <line
          key={i}
          x1={50 + Math.cos(a) * 28}
          y1={50 + Math.sin(a) * 28}
          x2={50 + Math.cos(a) * 40}
          y2={50 + Math.sin(a) * 40}
          stroke={ink}
          strokeWidth="4"
        />
      );
    })}
  </Svg>
);

export const Heart = ({ color = 'var(--berry)', ...props }) => (
  <Svg {...props}>
    <path
      d="M50 86 C22 64 8 47 13 31 C18 16 39 13 50 30 C61 13 82 16 87 31 C92 47 78 64 50 86 Z"
      fill={color}
      stroke={ink}
      strokeWidth="4"
    />
  </Svg>
);

export const Squiggle = ({ color = 'var(--coral)', ...props }) => (
  <Svg viewBox="0 0 100 40" {...props}>
    <path d="M4 20 C14 2 24 2 29 20 S44 38 50 20 S66 2 71 20 S86 38 96 20" stroke={color} strokeWidth="6" />
  </Svg>
);

export const Flower = ({ color = 'var(--berry)', center = 'var(--sun)', ...props }) => (
  <Svg {...props}>
    {Array.from({ length: 5 }).map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="27"
        rx="13"
        ry="20"
        fill={color}
        stroke={ink}
        strokeWidth="3.5"
        transform={`rotate(${i * 72} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="12" fill={center} stroke={ink} strokeWidth="3.5" />
  </Svg>
);

export const Cloud = ({ color = '#fff', ...props }) => (
  <Svg {...props}>
    <path
      d="M26 72 C10 72 7 53 21 48 C19 31 40 24 48 37 C55 22 78 25 77 44 C93 45 94 72 76 72 Z"
      fill={color}
      stroke={ink}
      strokeWidth="4"
    />
  </Svg>
);

export const Rainbow = (props) => (
  <Svg viewBox="0 0 100 60" {...props}>
    <path d="M8 56 A42 42 0 0 1 92 56" stroke="var(--coral)" strokeWidth="8" />
    <path d="M20 56 A30 30 0 0 1 80 56" stroke="var(--sun)" strokeWidth="8" />
    <path d="M32 56 A18 18 0 0 1 68 56" stroke="var(--sky)" strokeWidth="8" />
  </Svg>
);

export const Sparkle = ({ color = 'var(--sky)', ...props }) => (
  <Svg {...props}>
    <path
      d="M50 6 C54 40 60 46 94 50 C60 54 54 60 50 94 C46 60 40 54 6 50 C40 46 46 40 50 6 Z"
      fill={color}
      stroke={ink}
      strokeWidth="3.5"
    />
  </Svg>
);

export const Spiral = ({ color = 'var(--lilac)', ...props }) => (
  <Svg {...props}>
    <path
      d="M50 50 c4 -4 10 0 8 6 c-3 8 -16 7 -18 -2 c-3 -12 12 -20 24 -14 c14 7 12 28 -4 32 c-18 5 -32 -10 -28 -26 c4 -18 26 -26 42 -16"
      stroke={color}
      strokeWidth="5"
    />
  </Svg>
);

export const CurlyArrow = ({ color = ink, ...props }) => (
  <Svg viewBox="0 0 120 70" {...props}>
    <path d="M6 14 C20 50 46 64 66 46 C78 35 66 24 58 34 C50 46 70 62 108 52" stroke={color} strokeWidth="3.5" />
    <path d="M96 42 L109 51 L97 62" stroke={color} strokeWidth="3.5" />
  </Svg>
);

// A crayon underline that draws itself when scrolled into view.
export const Underline = ({ color = 'var(--coral)', delay = 0.3, ...props }) => (
  <Svg viewBox="0 0 300 24" preserveAspectRatio="none" {...props}>
    <motion.path
      d="M4 15 C60 5 120 5 170 11 S258 21 296 7"
      stroke={color}
      strokeWidth="7"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: 'easeInOut' }}
    />
  </Svg>
);

const Doodles = {
  Star, Sun, Heart, Squiggle, Flower, Cloud, Rainbow, Sparkle, Spiral, CurlyArrow, Underline,
};

export default Doodles;
