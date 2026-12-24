/** What a market can choose about this widget. */
export interface ResultGridOptions {
  /** `with-facts` also says who sells it and has buttons to save and compare it. */
  readonly card: 'small' | 'with-facts';
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_GRID_DEFAULTS: ResultGridOptions = {
  card: 'small',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultGridOptions(
  options: Partial<ResultGridOptions> = {},
): ResultGridOptions {
  return { ...RESULT_GRID_DEFAULTS, ...options };
}
