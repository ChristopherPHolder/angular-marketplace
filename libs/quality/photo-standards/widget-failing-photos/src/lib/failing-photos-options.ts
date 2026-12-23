/** What a market can choose about this widget. */
export interface FailingPhotosOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FAILING_PHOTOS_DEFAULTS: FailingPhotosOptions = {
  title: 'Failing photos',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFailingPhotosOptions(
  options: Partial<FailingPhotosOptions> = {},
): FailingPhotosOptions {
  const chosen = { ...FAILING_PHOTOS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
