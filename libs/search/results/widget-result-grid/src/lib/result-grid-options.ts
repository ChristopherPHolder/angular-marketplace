/** What a market can choose about this widget. */
export interface ResultGridOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_GRID_DEFAULTS: ResultGridOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultGridOptions(
  options: Partial<ResultGridOptions> = {},
): ResultGridOptions {
  return { ...RESULT_GRID_DEFAULTS, ...options };
}
