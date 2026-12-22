/** What a market can choose about this widget. */
export interface CollectionGridOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COLLECTION_GRID_DEFAULTS: CollectionGridOptions = {
  title: 'Collections people follow',
  count: 8,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCollectionGridOptions(
  options: Partial<CollectionGridOptions> = {},
): CollectionGridOptions {
  const chosen = { ...COLLECTION_GRID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
