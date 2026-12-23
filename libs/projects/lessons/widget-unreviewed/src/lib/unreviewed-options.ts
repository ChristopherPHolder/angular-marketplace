/** What a market can choose about this widget. */
export interface UnreviewedOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNREVIEWED_DEFAULTS: UnreviewedOptions = {
  title: 'Lessons to review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnreviewedOptions(
  options: Partial<UnreviewedOptions> = {},
): UnreviewedOptions {
  const chosen = { ...UNREVIEWED_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
