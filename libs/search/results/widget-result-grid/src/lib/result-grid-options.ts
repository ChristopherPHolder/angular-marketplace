/** What a market can choose about this widget. */
export interface ResultGridOptions {
  /**
   * `with-facts` also says who sells it.
   * `with-chips` has a chip for every fact, and shows more of it right here.
   * `photo-first` has a large picture, and one line of facts.
   */
  readonly card: 'small' | 'with-facts' | 'with-chips' | 'photo-first';
  /** Says how many there are above the results, or which of them these are below. */
  readonly count: 'above' | 'below';
  readonly whenEmpty: 'hide' | 'say';
}

export const RESULT_GRID_DEFAULTS: ResultGridOptions = {
  card: 'small',
  count: 'above',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readResultGridOptions(
  options: Partial<ResultGridOptions> = {},
): ResultGridOptions {
  return { ...RESULT_GRID_DEFAULTS, ...options };
}
