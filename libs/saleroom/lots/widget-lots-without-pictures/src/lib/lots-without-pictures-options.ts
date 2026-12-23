/** What a market can choose about this widget. */
export interface LotsWithoutPicturesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOTS_WITHOUT_PICTURES_DEFAULTS: LotsWithoutPicturesOptions = {
  title: 'Lots without pictures',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLotsWithoutPicturesOptions(
  options: Partial<LotsWithoutPicturesOptions> = {},
): LotsWithoutPicturesOptions {
  const chosen = { ...LOTS_WITHOUT_PICTURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
