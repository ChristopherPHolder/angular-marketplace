/** What a market can choose about this widget. */
export interface OwnersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OWNERS_DEFAULTS: OwnersOptions = {
  title: 'Actions by priority',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOwnersOptions(
  options: Partial<OwnersOptions> = {},
): OwnersOptions {
  const chosen = { ...OWNERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
