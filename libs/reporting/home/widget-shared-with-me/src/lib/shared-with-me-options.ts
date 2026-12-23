/** What a market can choose about this widget. */
export interface SharedWithMeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHARED_WITH_ME_DEFAULTS: SharedWithMeOptions = {
  title: 'Shared with me',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSharedWithMeOptions(
  options: Partial<SharedWithMeOptions> = {},
): SharedWithMeOptions {
  const chosen = { ...SHARED_WITH_ME_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
