/** What a market can choose about this widget. */
export interface ShelfSpaceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHELF_SPACE_DEFAULTS: ShelfSpaceOptions = {
  title: 'Shelf space',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readShelfSpaceOptions(
  options: Partial<ShelfSpaceOptions> = {},
): ShelfSpaceOptions {
  return { ...SHELF_SPACE_DEFAULTS, ...options };
}
