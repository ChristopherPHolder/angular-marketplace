/** What a market can choose about this widget. */
export interface KeyFactsOptions {
  readonly title: string;
  readonly count: number;
  /** Which ones, by their name in the catalog. Those on its cards without it. */
  readonly attributes: readonly string[];
  /** For `chips`: those that say what they are, and not only the answer. */
  readonly labelled: readonly string[];
  /**
   * For `to scale`: a side view for each answer that has one, such as `Yacht`.
   * It is as wide as the thing is long and stands on its lower edge.
   */
  readonly drawings: readonly {
    readonly answer: string;
    readonly picture: string;
  }[];
  readonly whenEmpty: 'hide' | 'say';
}

export const KEY_FACTS_DEFAULTS: KeyFactsOptions = {
  title: 'Key facts',
  count: 6,
  attributes: [],
  labelled: [],
  drawings: [],
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readKeyFactsOptions(
  options: Partial<KeyFactsOptions> = {},
): KeyFactsOptions {
  const chosen = { ...KEY_FACTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(12, Math.max(2, chosen.count)),
  };
}
