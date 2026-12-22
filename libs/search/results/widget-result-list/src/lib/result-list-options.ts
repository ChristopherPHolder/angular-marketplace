/** What a market can choose about this widget. */
export interface ResultListOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_LIST_DEFAULTS: ResultListOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultListOptions(
  options: Partial<ResultListOptions> = {},
): ResultListOptions {
  return { ...RESULT_LIST_DEFAULTS, ...options };
}
