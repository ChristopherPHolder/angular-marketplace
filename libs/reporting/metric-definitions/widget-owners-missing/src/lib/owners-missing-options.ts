/** What a market can choose about this widget. */
export interface OwnersMissingOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OWNERS_MISSING_DEFAULTS: OwnersMissingOptions = {
  title: 'Definitions without owner',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOwnersMissingOptions(
  options: Partial<OwnersMissingOptions> = {},
): OwnersMissingOptions {
  const chosen = { ...OWNERS_MISSING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
