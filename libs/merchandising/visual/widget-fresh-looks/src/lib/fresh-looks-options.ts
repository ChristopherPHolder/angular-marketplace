/** What a market can choose about this widget. */
export interface FreshLooksOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FRESH_LOOKS_DEFAULTS: FreshLooksOptions = {
  title: 'Fresh looks',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFreshLooksOptions(
  options: Partial<FreshLooksOptions> = {},
): FreshLooksOptions {
  const chosen = { ...FRESH_LOOKS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
