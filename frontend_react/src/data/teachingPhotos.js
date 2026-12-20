// Every image dropped into src/assets/teaching/ shows up in the Teaching section automatically.
// Files are shown in filename order, so a number prefix controls the order:
//   01-castle-drawing-class.jpg  ->  caption "Castle drawing class"
const context = require.context('../assets/teaching', false, /\.(png|jpe?g|webp|gif|avif)$/i);

const toCaption = (key) => {
  const words = key
    .replace(/^\.\//, '')
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  return words ? words[0].toUpperCase() + words.slice(1) : '';
};

export const teachingPhotos = context
  .keys()
  .sort()
  .map((key) => ({ src: context(key), caption: toCaption(key) }));

export default teachingPhotos;
