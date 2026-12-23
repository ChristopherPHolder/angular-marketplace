/** Grids of things, the same everywhere: on result pages, overviews and in widgets. */

const endsAt = (n) => `.items:has(> :last-child:nth-child(${n}))`;

/**
 * Columns for a certain number of things: as many as it takes to leave none
 * of them alone in the last row.
 *
 * @param isSmall true for tiles, which fit twice on a phone
 */
export const fullRows = (isSmall) =>
  isSmall
    ? `.items { grid-template-columns: repeat(var(--columns, 2), minmax(0, 1fr)); }
@container (width >= 36rem) { .items { --columns: 3; } ${endsAt('3n + 1')} { --columns: 4; } }
@container (width >= 60rem) { .items { --columns: 4; } ${endsAt('4n + 1')}, ${endsAt('5n')} { --columns: 5; } ${endsAt('6n')} { --columns: 6; } }`
    : `.items { grid-template-columns: repeat(var(--columns, 1), minmax(0, 1fr)); }
@container (width >= 34rem) { .items { --columns: 2; } }
@container (width >= 48rem) { ${endsAt('3n')} { --columns: 3; } }
@container (width >= 64rem) { .items { --columns: 3; } ${endsAt('4n')}, ${endsAt('3n + 1')} { --columns: 4; } }`;
