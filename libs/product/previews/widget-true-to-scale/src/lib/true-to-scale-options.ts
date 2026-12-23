/** What a market can choose about this widget. */
export interface TrueToScaleOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TRUE_TO_SCALE_DEFAULTS: TrueToScaleOptions = {
  title: 'True to scale',
  attribute: 'true-sizes',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readTrueToScaleOptions(
  options: Partial<TrueToScaleOptions> = {},
): TrueToScaleOptions {
  return { ...TRUE_TO_SCALE_DEFAULTS, ...options };
}
