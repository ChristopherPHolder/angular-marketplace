/** What a market can choose about this widget. */
export interface PreferredMethodOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PREFERRED_METHOD_DEFAULTS: PreferredMethodOptions = {
  title: 'Preferred methods',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPreferredMethodOptions(
  options: Partial<PreferredMethodOptions> = {},
): PreferredMethodOptions {
  const chosen = { ...PREFERRED_METHOD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
