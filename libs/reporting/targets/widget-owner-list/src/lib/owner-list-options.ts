/** What a market can choose about this widget. */
export interface OwnerListOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OWNER_LIST_DEFAULTS: OwnerListOptions = {
  title: 'Targets by owner',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOwnerListOptions(
  options: Partial<OwnerListOptions> = {},
): OwnerListOptions {
  const chosen = { ...OWNER_LIST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
