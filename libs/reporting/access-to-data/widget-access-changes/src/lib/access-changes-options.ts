/** What a market can choose about this widget. */
export interface AccessChangesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCESS_CHANGES_DEFAULTS: AccessChangesOptions = {
  title: 'Access changes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccessChangesOptions(
  options: Partial<AccessChangesOptions> = {},
): AccessChangesOptions {
  const chosen = { ...ACCESS_CHANGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
