/** How many columns and rows of the four-column grid a tile takes. */
export interface Tile {
  readonly columns: number;
  readonly rows: number;
}

const small: Tile = { columns: 1, rows: 1 };
const wide: Tile = { columns: 2, rows: 1 };
const full: Tile = { columns: 4, rows: 1 };
const large: Tile = { columns: 2, rows: 2 };

/**
 * Sizes for any number of widgets, so that they always end in a full rectangle.
 * The first is the largest, two rows high. Up to four fit beside it and
 * the rest goes in rows below.
 */
export function bentoTiles(count: number): readonly Tile[] {
  if (count <= 0) return [];
  if (count === 1) return [{ columns: 4, rows: 2 }];
  const beside = [
    [large],
    [wide, wide],
    [wide, small, small],
    [small, small, small, small],
  ][Math.min(count - 1, 4) - 1];
  const below = count - 1 - beside.length;
  const lastRow = [[], [full], [wide, wide], [wide, small, small]][below % 4];
  return [
    large,
    ...beside,
    ...Array.from({ length: below - lastRow.length }, () => small),
    ...lastRow,
  ];
}
