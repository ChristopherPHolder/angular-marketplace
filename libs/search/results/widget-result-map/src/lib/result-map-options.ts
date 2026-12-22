/** What a market can choose about this widget. */
export interface ResultMapOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_MAP_DEFAULTS: ResultMapOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultMapOptions(
  options: Partial<ResultMapOptions> = {},
): ResultMapOptions {
  return { ...RESULT_MAP_DEFAULTS, ...options };
}
