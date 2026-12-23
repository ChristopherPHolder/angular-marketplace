/** What a market can choose about this widget. */
export interface MissingImagesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSING_IMAGES_DEFAULTS: MissingImagesOptions = {
  title: 'Items to photograph',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissingImagesOptions(
  options: Partial<MissingImagesOptions> = {},
): MissingImagesOptions {
  const chosen = { ...MISSING_IMAGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
