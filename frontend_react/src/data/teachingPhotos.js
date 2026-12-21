// Every image dropped into src/assets/teaching/ shows up in the Teaching section automatically.
// Filename format: <category>-<order>-<caption>.jpg
//   01-03-spring-flower-painting.jpg  ->  Art classes wall, 3rd, caption "Spring flower painting"
//   02-01-class-photo.jpg             ->  Childcare wall, 1st, caption "Class photo"
// The order number is optional. Categories are set up in `teaching.walls` in content.js.
const context = require.context('../assets/teaching', false, /\.(png|jpe?g|webp|gif|avif)$/i);

const parse = (key) => {
  const name = key.replace(/^\.\//, '').replace(/\.[^.]+$/, '');
  const match = name.match(/^(\d+)[-_ ]+(?:\d+[-_ ]+)?(.*)$/);
  const category = match ? match[1] : '';
  const words = (match ? match[2] : name).replace(/[-_]+/g, ' ').trim();
  return {
    category,
    caption: words ? words[0].toUpperCase() + words.slice(1) : '',
  };
};

export const teachingPhotos = context
  .keys()
  .sort()
  .map((key) => ({ src: context(key), ...parse(key) }));

export default teachingPhotos;
