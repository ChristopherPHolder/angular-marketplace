/** What a market can choose about this widget. */
export interface SaveRateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SAVE_RATE_DEFAULTS: SaveRateOptions = {
  title: 'Still subscribed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSaveRateOptions(
  options: Partial<SaveRateOptions> = {},
): SaveRateOptions {
  return { ...SAVE_RATE_DEFAULTS, ...options };
}
