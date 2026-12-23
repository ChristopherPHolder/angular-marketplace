/** What a market can choose about this widget. */
export interface UnacknowledgedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNACKNOWLEDGED_DEFAULTS: UnacknowledgedOptions = {
  title: 'Not yet acknowledged',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnacknowledgedOptions(
  options: Partial<UnacknowledgedOptions> = {},
): UnacknowledgedOptions {
  const chosen = { ...UNACKNOWLEDGED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
