/** What a market can choose about this widget. */
export interface KeyAccountHealthOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const KEY_ACCOUNT_HEALTH_DEFAULTS: KeyAccountHealthOptions = {
  title: 'Key accounts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readKeyAccountHealthOptions(
  options: Partial<KeyAccountHealthOptions> = {},
): KeyAccountHealthOptions {
  const chosen = { ...KEY_ACCOUNT_HEALTH_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
