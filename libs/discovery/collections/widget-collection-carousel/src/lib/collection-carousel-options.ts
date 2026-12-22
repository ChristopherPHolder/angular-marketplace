/** What a market can choose about this widget. */
export interface CollectionCarouselOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COLLECTION_CAROUSEL_DEFAULTS: CollectionCarouselOptions = {
  title: 'Put together with care',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCollectionCarouselOptions(
  options: Partial<CollectionCarouselOptions> = {},
): CollectionCarouselOptions {
  const chosen = { ...COLLECTION_CAROUSEL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
