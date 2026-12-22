/** Grids of things, the same everywhere: on result pages, overviews and in widgets. */

/**
 * The view of an entity in a grid. Listings have a small one, because people
 * look through many of them: picture, name and price.
 */
export const gridView = ({ name }) =>
  name === 'listing' ? 'minimal-card' : 'card';

/** Two beside each other on the smallest phone, for the ones with a small view. */
export const pairs = (least) =>
  `repeat(auto-fill, minmax(min(calc(50% - var(--space) * 1.5), ${least}), 1fr))`;
const singles = (least) =>
  `repeat(auto-fill, minmax(min(100%, ${least}), 1fr))`;

/**
 * Styles of a `<ul>` with these.
 *
 * @param row how many there are at most, when a wide page should have all of them in one row
 */
export const gridOf = (entity, row) =>
  `ul { display: grid; ${
    entity.name === 'listing'
      ? `grid-template-columns: ${pairs('13rem')}; gap: calc(var(--space) * 6) calc(var(--space) * 3);`
      : `grid-template-columns: ${singles('16rem')}; gap: calc(var(--space) * 5);`
  } margin: 0; padding: 0; list-style: none; }${
    row
      ? `\n@container (width >= 48rem) { ul { grid-template-columns: repeat(${row}, minmax(0, 1fr)); } }`
      : ''
  }`;
