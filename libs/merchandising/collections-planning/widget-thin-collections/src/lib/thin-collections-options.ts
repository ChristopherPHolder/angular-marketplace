/** What a market can choose about this widget. */
export interface ThinCollectionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const THIN_COLLECTIONS_DEFAULTS: ThinCollectionsOptions = {
  title: 'Thin collections',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readThinCollectionsOptions(
  options: Partial<ThinCollectionsOptions> = {},
): ThinCollectionsOptions {
  const chosen = { ...THIN_COLLECTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
