/** What a market can choose about this widget. */
export interface KeyFactsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const KEY_FACTS_DEFAULTS: KeyFactsOptions = {
  title: 'Key facts',
  count: 6,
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
