/** What a market can choose about this widget. */
export interface UnusualUseOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNUSUAL_USE_DEFAULTS: UnusualUseOptions = {
  title: 'Unusual use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnusualUseOptions(
  options: Partial<UnusualUseOptions> = {},
): UnusualUseOptions {
  const chosen = { ...UNUSUAL_USE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
